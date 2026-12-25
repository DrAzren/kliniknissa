// Alat babak 3D: pentas + kapsyen selamat, objek yang muncul (pop) ikut perkataan, plak ikon, konfeti, asap, hujan.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import * as THREE from 'three';
import {SceneProps} from '../topics/_kit/kit';
import {put, rbox, softDisc} from './sets';
import {Stage3D, StageProps} from './Stage3D';
import {text3} from './text3';

export type P3 = [number, number, number];
const store = new Map<string, unknown>();
/** Bina sekali bagi setiap halaman pelayar; babak hanya menggerakkannya. */
export const once = <T,>(key: string, make: () => T): T => {
  let v = store.get(key) as T | undefined;
  if (v === undefined) store.set(key, (v = make()));
  return v;
};
export const G = (...o: (THREE.Object3D | null | undefined | false)[]): THREE.Group => {
  const g = new THREE.Group();
  for (const x of o) if (x) g.add(x);
  return g;
};
export const rnd = (n: number) => {
  const s = Math.sin(n * 127.1 + 74.7) * 43758.5453;
  return s - Math.floor(s);
};
export const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const ease = (u: number) => {
  const t = clamp01(u);
  return t * t * (3 - 2 * t);
};
/** 0 -> 1 licin dari bingkai a selama d. */
export const ramp = (f: number, a: number, d: number) => ease((f - a) / d);
/** 0 -> 1 dengan lantunan kecil; bermula 3 bingkai awal supaya kena pada perkataan. */
export const pop = (f: number, a: number, d = 12) => {
  const u = (f - a + 3) / d;
  if (u <= 0) return 0;
  if (u >= 1) return 1;
  const c = 1.9, v = u - 1;
  return 1 + (c + 1) * v * v * v + c * v * v;
};
export type ShowOpt = {rot?: P3; out?: number; bob?: number; seed?: number; spin?: number};
/** Letak objek; muncul pada bingkai `a`, hilang pada `out`. */
export const show = (o: THREE.Object3D, f: number, a: number, pos: P3, s = 1, {rot = [0, 0, 0], out, bob = 0.06, seed = 0, spin = 0}: ShowOpt = {}): THREE.Object3D => {
  const k = pop(f, a) * (out === undefined ? 1 : 1 - ramp(f, out, 7));
  o.visible = k > 0.002;
  o.scale.setScalar(Math.max(0.0001, s * k));
  o.position.set(pos[0], pos[1] + bob * Math.sin(f / 17 + seed * 1.9), pos[2]);
  o.rotation.set(rot[0], rot[1] + spin * f, rot[2]);
  return o;
};
export const still = (o: THREE.Object3D, pos: P3, s = 1, rot: P3 = [0, 0, 0]): THREE.Object3D => {
  o.position.set(...pos);
  o.scale.setScalar(s);
  o.rotation.set(...rot);
  return o;
};

/** Plak bulat bersudut lembut dengan prop 3D di depan dan label di bawah. */
export const plaque = (key: string, icon: () => THREE.Object3D, label: string, o: {w?: number; h?: number; bg?: string; fg?: string; em?: number; s?: number; at?: P3; rot?: P3} = {}): THREE.Object3D =>
  once(`plaque|${key}|${label}`, () => {
    const {w = 2.15, h = 2.2, bg = '#ffffff', fg = '#1E1A4A', em = 0.4, s = 1, at = [0, 0.3, 0.42], rot = [0, 0, 0]} = o;
    const g = new THREE.Group();
    const lines = label.split('\n').length;
    put(g, rbox(w, h, 0.26, 0.3), new THREE.MeshStandardMaterial({color: bg, roughness: 0.62}));
    const i = icon();
    still(i, at, s, rot);
    g.add(i);
    const t = text3(label, em, fg, {flat: true, depth: 0.03, maxW: w - 0.26, lineH: 1.08});
    t.position.set(0, -h / 2 + 0.3 + (lines - 1) * em * 0.5, 0.14);
    g.add(t);
    return g;
  });

const CONF = ['#F6C945', '#E4629F', '#2BB3A3', '#8E74E8', '#ffffff', '#FF8A5C'];
/** Letupan konfeti dari titik `at`. */
export const confetti = (key: string, f: number, a: number, at: P3, n = 70): THREE.Object3D => {
  const m = once(`conf|${key}`, () => {
    const i = new THREE.InstancedMesh(new THREE.BoxGeometry(0.16, 0.1, 0.02), new THREE.MeshBasicMaterial({color: '#ffffff'}), n);
    for (let k = 0; k < n; k++) i.setColorAt(k, new THREE.Color(CONF[k % CONF.length]));
    i.frustumCulled = false;
    return i;
  });
  const t = (f - a) / 30;
  m.visible = t > 0 && t < 3.2;
  if (!m.visible) return m;
  const d = new THREE.Object3D();
  for (let k = 0; k < n; k++) {
    const an = rnd(k) * Math.PI * 2, sp = 2.2 + rnd(k + 200) * 4.2;
    const drag = 1 - Math.exp(-2.1 * t);
    d.position.set(at[0] + (Math.cos(an) * sp * drag) / 1.6, at[1] + (4.2 + rnd(k + 90) * 4.6) * drag * 0.62 - 1.5 * t * t, at[2] + ((rnd(k + 300) - 0.35) * 3.4 * drag) / 1.6);
    d.rotation.set(t * (3 + 5 * rnd(k + 11)), t * (2 + 6 * rnd(k + 21)), an);
    const s = clamp01((3.2 - t) * 1.6) * (0.8 + 0.7 * rnd(k + 41));
    d.scale.set(s, s, s);
    d.updateMatrix();
    m.setMatrixAt(k, d.matrix);
  }
  m.instanceMatrix.needsUpdate = true;
  return m;
};

/** Asap / wap: bebola separa lut yang naik dan mengembang. */
export const smoke = (key: string, f: number, at: P3, o: {n?: number; rise?: number; size?: number; color?: string; alpha?: number; drift?: number; speed?: number; k?: number} = {}): THREE.Object3D => {
  const {n = 7, rise = 2.2, size = 0.32, color = '#d9d6e6', alpha = 0.5, drift = 0.35, speed = 0.55, k = 1} = o;
  const g = once(`smoke|${key}`, () => {
    const q = new THREE.Group();
    for (let i = 0; i < n; i++) {
      const s = softDisc(color, 1, alpha);
      q.add(s);
    }
    return q;
  });
  g.visible = k > 0.01;
  g.position.set(...at);
  g.children.forEach((c, i) => {
    const u = ((f / 30) * speed + i / n) % 1;
    c.position.set(Math.sin(i * 2.4 + u * 4) * drift * u, u * rise, 0.02 * i);
    c.scale.setScalar(size * (0.6 + 1.9 * u));
    ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = alpha * k * Math.min(1, u * 6) * (1 - u) ** 1.2;
  });
  return g;
};

/** Titisan (hujan, air mata): `drops` titis jatuh dalam jarak `fall`. */
export const drops = (key: string, f: number, at: P3, o: {n?: number; w?: number; fall?: number; size?: number; color?: string; speed?: number} = {}): THREE.Object3D => {
  const {n = 7, w = 1.6, fall = 1.5, size = 0.1, color = '#7CC4F5', speed = 1.1} = o;
  const g = once(`drops|${key}`, () => {
    const q = new THREE.Group();
    const geo = new THREE.LatheGeometry([[0, -1], [0.62, -0.75], [0.8, -0.3], [0.55, 0.25], [0.2, 0.9], [0, 1.3]].map(([x, y]) => new THREE.Vector2(x, y)), 18);
    const m = new THREE.MeshStandardMaterial({color, roughness: 0.15, emissive: color, emissiveIntensity: 0.25});
    for (let i = 0; i < n; i++) q.add(new THREE.Mesh(geo, m));
    return q;
  });
  g.position.set(...at);
  g.children.forEach((c, i) => {
    const u = ((f / 30) * speed + rnd(i + 5)) % 1;
    c.position.set(n === 1 ? 0 : (i / (n - 1) - 0.5) * w, -u * fall, 0);
    c.scale.setScalar(size * Math.min(1, u * 8) * Math.min(1, (1 - u) * 6));
  });
  return g;
};
/** Air mata di kedua-dua pipi (ruang kepala). */
export const tears = (key: string, f: number, k = 1): THREE.Object3D => {
  const g = once(`tears|${key}`, () => new THREE.Group());
  g.clear();
  for (const s of [-1, 1]) {
    const d = drops(`${key}|t${s}`, f + s * 8, [0.5 * s, -0.2, 0.98], {n: 2, w: 0.06, fall: 0.62, size: 0.075 * k, speed: 0.9});
    d.rotation.x = -0.12;
    g.add(d);
  }
  return g;
};
/** Tanda peluh / resah di sisi kepala. */
export const sweat = (key: string, f: number, k = 1): THREE.Object3D => drops(`${key}|sw`, f, [0.98, 0.72, 0.5], {n: 1, fall: 0.7, size: 0.12 * k, speed: 0.75});
/** Gelang denyut (sakit) yang mengembang. */
export const pulse = (key: string, f: number, at: P3, o: {r?: number; color?: string; n?: number; k?: number} = {}): THREE.Object3D => {
  const {r = 1.1, color = '#FF5C6C', n = 3, k = 1} = o;
  const g = once(`pulse|${key}`, () => {
    const q = new THREE.Group();
    for (let i = 0; i < n; i++) q.add(new THREE.Mesh(new THREE.TorusGeometry(1, 0.045, 10, 56), new THREE.MeshBasicMaterial({color, transparent: true, depthWrite: false})));
    return q;
  });
  g.visible = k > 0.01;
  g.position.set(...at);
  g.children.forEach((c, i) => {
    const u = (f / 34 + i / n) % 1;
    c.scale.setScalar(Math.max(0.01, r * (0.25 + 0.75 * u) * k));
    ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.95 * (1 - u);
  });
  return g;
};

/** Bayang lembut di atas supaya kapsyen mudah dibaca di atas set 3D yang cerah. */
export const TopShade: React.FC<{h?: number; a?: number}> = ({h = 760, a = 0.8}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: h, background: `linear-gradient(180deg, rgba(25,16,70,${a}) 0%, rgba(25,16,70,${a * 0.75}) 45%, rgba(25,16,70,0) 100%)`}} />
);
/** Pentas satu babak: bibir ikut suara, kamera bergerak perlahan, kapsyen sentiasa boleh dibaca. */
export const Shot: React.FC<Omit<StageProps, 'voice' | 'dur'> & {p: SceneProps; shade?: number; children?: React.ReactNode}> = ({p, shade = 0.8, children, push = 1.05, ...st}) => (
  <AbsoluteFill>
    <Stage3D {...st} push={push} dur={p.dur} voice={{wf: p.wf, start: p.start}} />
    <TopShade a={shade} />
    {children}
  </AbsoluteFill>
);
