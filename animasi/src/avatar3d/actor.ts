// Pelakon: watak + jejak mood/pose + nafas, kelipan mata, gerak kepala dan bibir. Semua dikira daripada nombor bingkai,
// jadi setiap bingkai boleh dirender berasingan (Remotion) dengan hasil yang sama.
import type * as THREE from 'three';
import {WordsFile} from '../lib/timeline';
import {Character, CharState, Preset3D} from './character';
import {FaceParams} from './face';
import {add, clamp01, mix, V3} from './geo';
import {mouthAt, speak} from './lipsync';
import {Legs, mirrorPose, mixMood, mixPose, Mood3D, MOODS3D, Pose3D, PoseDef, POSES3D} from './poses';

/** Satu nilai, atau senarai [bingkai, nilai] yang bertukar dengan peralihan licin. */
export type Track<T> = T | [number, T][];

export type Actor = {
  preset: Preset3D;
  x?: number;
  y?: number;
  z?: number;
  /** darjah; + = berpaling ke kanan penonton */
  yaw?: Track<number>;
  scale?: number;
  mood?: Track<Mood3D>;
  pose?: Track<Pose3D> | PoseDef;
  /** kaki berlari/berjalan (lihat runLegs, walkLegs) */
  legs?: Legs | null;
  /** prop dalam tangan (R/L = kanan/kiri penonton) */
  hold?: {R?: THREE.Object3D | null; L?: THREE.Object3D | null};
  /** objek di ruang kepala (air mata, peluh) dan di ruang badan (beg sekolah) */
  wear?: THREE.Object3D[];
  carry?: THREE.Object3D[];
  /** senget seluruh badan: [ke depan, ke sisi] dalam darjah */
  tilt?: [number, number];
  /** tukar tangan kiri/kanan */
  flip?: boolean;
  /** bibir ikut suara: true, atau julat bingkai [mula, tamat][] */
  talk?: boolean | [number, number][];
  /** arah mata tambahan [x, y], ±0.05 */
  look?: Track<[number, number]>;
  /** tunduk/toleh/senget kepala tambahan (radian) */
  head?: V3;
  seed?: number;
  /** warna kulit bercampur (demam merah, pucat) */
  flush?: {color: string; amount: number};
  hide?: boolean;
  /** tiada bayang sentuh (duduk, di atas blok) */
  noShadow?: boolean;
  /** tinggi permukaan di bawah kaki, untuk bayang sentuh */
  floor?: number;
};

const isTrack = <T,>(t: Track<T>): t is [number, T][] => Array.isArray(t) && Array.isArray(t[0]);
/** easeOutBack kecil: sampai sedikit terlebih, kemudian duduk. */
const settle = (u: number) => {
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const c = 0.9, v = u - 1;
  return 1 + (c + 1) * v * v * v + c * v * v;
};
export const track = <T,>(tr: Track<T>, f: number, dur: number, blend: (a: T, b: T, u: number) => T): T => {
  if (!isTrack(tr)) return tr;
  let i = 0;
  while (i + 1 < tr.length && f >= tr[i + 1][0]) i++;
  if (i === 0) return tr[0][1];
  const u = settle((f - tr[i][0]) / dur);
  return u === 1 ? tr[i][1] : blend(tr[i - 1][1], tr[i][1], u);
};
const trackDef = <K, D>(tr: Track<K>, f: number, dur: number, get: (k: K) => D, blend: (a: D, b: D, u: number) => D): D => {
  if (!isTrack(tr)) return get(tr);
  return track(tr.map(([a, k]) => [a, get(k)] as [number, D]), f, dur, blend);
};

const hash = (n: number) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
/** Kelipan: 0 = mata biasa, 1 = tertutup. */
const blink = (t: number, seed: number) => {
  const P = 3.1;
  for (const k of [Math.floor(t / P) - 1, Math.floor(t / P), Math.floor(t / P) + 1]) {
    const c = (k + 0.25 + 0.6 * hash(k + seed * 17)) * P;
    const twice = hash(k * 3 + seed) > 0.8;
    for (const o of twice ? [0, 0.28] : [0]) {
      const d = t - c - o;
      if (d > -0.07 && d < 0.13) return d < 0 ? 1 + d / 0.07 : d < 0.04 ? 1 : 1 - (d - 0.04) / 0.09;
    }
  }
  return 0;
};
const drift = (t: number, seed: number) => {
  const k = Math.floor(t / 1.7 + seed * 0.37);
  const u = clamp01((t / 1.7 + seed * 0.37 - k) * 9);
  const g = (n: number): [number, number] => (hash(n + seed) < 0.45 ? [0, 0] : [(hash(n * 2 + seed) - 0.5) * 0.045, (hash(n * 5 + seed) - 0.5) * 0.02]);
  const [a, b] = [g(k - 1), g(k)];
  return [mix(a[0], b[0], u), mix(a[1], b[1], u)];
};

const isPose = (p: Actor['pose']): p is PoseDef => !!p && typeof p === 'object' && 'lean' in p;

export const actorState = (a: Actor, f: number, fps: number, voice?: {wf: WordsFile; start: number}): CharState & {yaw: number} => {
  const seed = a.seed ?? 0;
  const t = f / fps + seed * 1.37;
  const mood = trackDef(a.mood ?? 'neutral', f, 9, (k) => MOODS3D[k], mixMood);
  let pose = isPose(a.pose) ? a.pose : trackDef(a.pose ?? 'down', f, 12, (k) => POSES3D[k], mixPose);
  if (a.flip) pose = mirrorPose(pose);
  const yaw = track(a.yaw ?? 0, f, 14, mix);
  const look = track(a.look ?? ([0, 0] as [number, number]), f, 6, (x, y, u) => [mix(x[0], y[0], u), mix(x[1], y[1], u)] as [number, number]);
  let face: FaceParams = mood.face;
  let talk = 0;
  if (a.talk && voice) {
    const on = a.talk === true || a.talk.some(([p, q]) => f >= p && f < q);
    if (on) {
      const m = mouthAt(voice.wf, voice.start + f / fps);
      face = speak(face, m);
      talk = m.talk;
    }
  }
  const b = blink(t, seed);
  const d = drift(t, seed);
  face = {
    ...face,
    open: [face.open[0] * (1 - b), face.open[1] * (1 - b)],
    arc: b > 0 && face.open[0] > 0.3 ? -0.6 : face.arc,
    gaze: [face.gaze[0] + d[0] + look[0], face.gaze[1] + d[1] + look[1]],
    browY: face.browY + talk * 0.02 * (0.5 + 0.5 * Math.sin(t * 5.1)),
  };
  const s = (w: number, o = 0) => Math.sin(t * w + o + seed);
  const sway: V3 = [0.012 * s(1.3) + talk * 0.03 * s(7.4) * (0.6 + 0.4 * s(2.3)), 0.02 * s(0.9, 1) + talk * 0.03 * s(3.1), 0.012 * s(1.1, 2) + talk * 0.02 * s(4.3, 1)];
  const wv: V3 = [talk * 0.05 * s(5.3), talk * 0.07 * s(6.1, 1), talk * 0.05 * s(4.7, 2)];
  const w0 = a.pose && !isPose(a.pose) && (isTrack(a.pose) ? [...a.pose].reverse().find(([k]) => f >= k + 6)?.[1] : a.pose) === 'wave';
  pose = {...pose, R: {...pose.R, w: add(pose.R.w, wv)}, L: {...pose.L, w: add(pose.L.w, [wv[0] * 0.6, -wv[1] * 0.6, wv[2]])}};
  return {face, pose, head: add(add(mood.head, sway), a.head ?? [0, 0, 0]), lean: add(mood.lean, [0.004 * s(1.7), 0.008 * s(0.7), 0.006 * s(0.8, 1)]), breath: s(1.75), wave: w0 ? 0.3 * Math.sin(t * 11) : 0, legs: a.legs, yaw};
};

const pool = new Map<string, Character>();
let refs = 0;
/** Watak dibina sekali bagi setiap halaman pelayar, kemudian diguna semula di semua babak. */
export const getCharacter = (p: Preset3D, copy: number): Character => {
  const k = `${p.id}#${copy}`;
  let c = pool.get(k);
  if (!c) pool.set(k, (c = new Character(p, (refs++ % 254) + 1)));
  return c;
};
