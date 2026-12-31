// Babak yang sama bentuknya dalam semua video 3D: "5 perkara", penutup Dr. Azren, senarai plak dan label nama.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {Actor} from '../../avatar3d/actor';
import {CAST} from '../../avatar3d/cast';
import {clamp01, confetti, G, once, pop, P3, ramp, show, Shot} from '../../avatar3d/kit3d';
import {check3, cross3} from '../../avatar3d/props3';
import {put, rbox} from '../../avatar3d/sets';
import {text3} from '../../avatar3d/text3';
import {SetName} from '../../avatar3d/world';
import {at, C, clamp, Pill, Pop, SceneProps, Txt} from '../_kit/kit';

export type {SceneProps};
export {at, C, Pill, Pop, Txt, useCurrentFrame, interpolate, clamp};

/** Pil teks 2D di tengah pada ketinggian `y` piksel. */
export const Mid: React.FC<{a: number; y: number; out?: number; children: React.ReactNode}> = ({a, y, out, children}) => {
  const f = useCurrentFrame();
  if (out !== undefined && f >= out + 6) return null;
  const k = out === undefined || f < out ? 1 : 1 - (f - out) / 6;
  return <Pop at={a} style={{left: 0, width: 1080, top: y + 14 * (1 - k), display: 'flex', justifyContent: 'center', ...(k < 1 ? {opacity: k} : {})}}>{children}</Pop>;
};
/** Label nama watak di bawah. */
export const Name: React.FC<{a: number; text: string; out?: number}> = ({a, text, out}) => (
  <Mid a={a} y={1392} out={out}><Pill text={text} bg={C.navy} size={50} /></Mid>
);

/** Baris lebar: prop 3D di kiri, teks di kanan. Asalan = tengah. */
export const row3 = (key: string, icon: () => THREE.Object3D, label: string, o: {s?: number; w?: number; h?: number; bg?: string; fg?: string; em?: number; dx?: number; dy?: number} = {}): THREE.Object3D =>
  once(`row|${key}|${label}`, () => {
    const {s = 0.62, w = 3.6, h = 1.36, bg = '#ffffff', fg = C.navy, em = 0.46, dx = 0, dy = 0} = o;
    const g = new THREE.Group();
    put(g, rbox(w, h, 0.26, 0.32), new THREE.MeshStandardMaterial({color: bg, roughness: 0.62}));
    const i = icon();
    i.scale.setScalar(s);
    i.position.set(-w / 2 + 0.78 + dx, dy, 0.42);
    g.add(i);
    const t = text3(label, em, fg, {flat: true, depth: 0.03, maxW: w - 1.45, lineH: 1.1});
    t.position.set(0.575, 0, 0.14);
    g.add(t);
    return g;
  });
/** Tag kecil berwarna dengan teks (lebar ikut teks). */
export const tag3 = (s: string, bg = '#E5404B', em = 0.42, fg = '#ffffff'): THREE.Object3D =>
  once(`tag|${s}|${bg}|${em}`, () => {
    const g = new THREE.Group();
    const t = text3(s, em, fg, {flat: true, depth: 0.03});
    const n = s.split('\n').length;
    put(g, rbox((t.userData.w as number) + em * 1.1, em * (0.65 + 1.12 * n), 0.2, em * 0.8), new THREE.MeshStandardMaterial({color: bg, roughness: 0.5}));
    t.position.z = 0.11;
    g.add(t);
    return g;
  });
/** Tanda betul/salah kecil di bucu plak. */
export const tick3 = (key: string, f: number, a: number, pos: P3, ok = true, s = 0.62) => show(once(`tick|${key}`, () => (ok ? check3() : cross3())), f, a, pos, s, {bob: 0});

/** Doktor yang bercakap dalam video. */
const DOCTORS = {azren: {preset: CAST.azren, label: 'Dr. Azren'}, aminah: {preset: CAST.aminah, label: 'Dr. Aminah'}} as const;
export type DoctorId = keyof typeof DOCTORS;

/** "Ini lima perkara": doktor dengan nombor 5 besar. */
export const Five3D: React.FC<{p: SceneProps; word: string; aFive: number; set?: SetName; extra?: Actor[]; doctor?: DoctorId}> = ({p, word, aFive, set = 'studio', extra = [], doctor = 'azren'}) => (
  <Shot
    p={p}
    set={set}
    cam={{x: 0, y: 7.45, h: 12.4, pitch: 2}}
    actors={[{preset: DOCTORS[doctor].preset, x: -1.72, yaw: 9, talk: true, mood: [[0, 'smile'], [aFive, 'happy']], pose: [[0, 'explain2'], [aFive, 'present']]}, ...extra]}
    extra={(f) => {
      const k = pop(f, aFive, 14);
      const five = once('five', () => text3('5', 4.7, C.yellow, {depth: 0.24, bevel: 0.035}));
      five.position.set(1.66, 7.95, 0.2);
      five.scale.setScalar(Math.max(0.001, k));
      five.rotation.y = (1 - Math.min(1, k)) * 2.2 - 0.16 + 0.05 * Math.sin(f / 14);
      return G(five, show(once(`five|${word}`, () => text3(word, 0.86, '#ffffff', {depth: 0.16, bevel: 0.03, maxW: 2.85})), f, aFive + 6, [1.66, 4.3, 0.5], 1, {rot: [0, -0.12, 0]}));
    }}
  />
);

/** Penutup: doktor di tengah dengan watak cerita, dua ayat penting, nama dan penafian. */
export const Closing3D: React.FC<{p: SceneProps; lines: {a: number; node: React.ReactNode}[]; aSaya: number; friends: Actor[]; azMood?: Actor['mood']; azPose?: Actor['pose']; set?: SetName; extra?: (f: number) => THREE.Object3D | null; doctor?: DoctorId}> = ({p, lines, aSaya, friends, azMood, azPose, set = 'studio', extra, doctor = 'azren'}) => {
  const f = useCurrentFrame();
  return (
    <Shot
      p={p}
      set={set}
      push={1.04}
      cam={{x: 0, y: 8.5, h: 14.4, pitch: 2}}
      actors={[...friends, {preset: DOCTORS[doctor].preset, x: 0, z: 1.3, talk: true, mood: azMood ?? [[0, 'smile'], [aSaya, 'happy']], pose: azPose ?? [[0, 'heart'], [aSaya, 'wave']]}]}
      extra={(k) => G(confetti('penutup', k, aSaya, [0, 7.4, -0.6], 60), extra?.(k))}
    >
      {lines.map((l, i) => <Mid key={i} a={l.a} y={486 + i * 112}>{l.node}</Mid>)}
      <Mid a={aSaya} y={1545}><Pill text={DOCTORS[doctor].label} bg={C.labelPink} size={58} /></Mid>
      <div style={{position: 'absolute', left: 0, top: 1690, width: 1080, display: 'flex', justifyContent: 'center', opacity: interpolate(f, [aSaya, aSaya + 10], [0, 1], clamp)}}>
        <div style={{background: 'rgba(25,16,70,.62)', borderRadius: 24, padding: '8px 26px'}}><Txt size={30} color="#fff">Video ini untuk pendidikan, bukan diagnosis.</Txt></div>
      </div>
    </Shot>
  );
};

/* ---------- prop & kesan yang bergerak ---------- */
/** Dinding air separa lut dengan permukaan berombak; `level` = tinggi purata. */
export const water = (key: string, f: number, level: number, z: number, o: {color?: string; alpha?: number; amp?: number; w?: number} = {}): THREE.Object3D => {
  const {color = '#2E9BEF', alpha = 0.62, amp = 0.34, w = 14} = o;
  const N = 90;
  const g = once(`water|${key}`, () => {
    const q = new THREE.Group();
    const strip = (m: THREE.Material, order: number) => {
      const b = new THREE.BufferGeometry();
      b.setAttribute('position', new THREE.BufferAttribute(new Float32Array((N + 1) * 6), 3));
      const idx: number[] = [];
      for (let i = 0; i < N; i++) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
      b.setIndex(idx);
      const s = new THREE.Mesh(b, m);
      s.frustumCulled = false;
      s.renderOrder = order;
      q.add(s);
    };
    strip(new THREE.MeshBasicMaterial({color, transparent: true, opacity: alpha, depthWrite: false, side: THREE.DoubleSide}), 3);
    strip(new THREE.MeshBasicMaterial({color: '#EAF7FF', transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide}), 4);
    return q;
  });
  const t = f / 30;
  const top = (x: number) => level + amp * (0.7 * Math.sin(1.05 * x + t * 2.6 + z) + 0.35 * Math.sin(2.3 * x - t * 3.3 + z * 2));
  g.children.forEach((c, k) => {
    const a = (c as THREE.Mesh).geometry.getAttribute('position') as THREE.BufferAttribute;
    for (let i = 0; i <= N; i++) {
      const x = (i / N - 0.5) * w, y = top(x);
      const th = 0.1 + 0.05 * Math.sin(x * 3 + t * 5);
      a.setXYZ(i * 2, x, k ? y + 0.02 : y, z + 0.01 * k);
      a.setXYZ(i * 2 + 1, x, k ? y - th : -3, z + 0.01 * k);
    }
    a.needsUpdate = true;
  });
  g.visible = level > -1.5;
  return g;
};
/** Bar carta tegak; tinggi `h` boleh berubah setiap bingkai. */
export const bar3 = (key: string, h: number, pos: P3, color: string, w = 1.35): THREE.Object3D => {
  const g = once(`bar|${key}`, () => {
    const q = new THREE.Group();
    q.add(new THREE.Mesh(undefined, new THREE.MeshStandardMaterial({color, roughness: 0.45})));
    q.children[0].castShadow = q.children[0].receiveShadow = true;
    return q;
  });
  const m = g.children[0] as THREE.Mesh;
  m.geometry.dispose();
  m.geometry = rbox(w, Math.max(0.06, h), 0.9, 0.18);
  m.position.y = h / 2;
  g.position.set(...pos);
  g.visible = h > 0.03;
  return g;
};
/** Ambulans masuk dari kanan, lampu berkelip. */
export const driveIn = (f: number, a: number, amb: THREE.Object3D, to: P3, s = 1, ry = -0.35): THREE.Object3D => {
  const u = clamp01((f - a) / 22);
  const k = 1 - (1 - u) ** 3;
  amb.position.set(to[0] + (1 - k) * 9, to[1] + 0.04 * Math.abs(Math.sin(f * 0.9)), to[2]);
  amb.rotation.set(0, ry, 0);
  amb.scale.setScalar(s);
  amb.visible = f >= a - 1;
  (amb.userData.blink as ((n: number) => void) | undefined)?.(f);
  const road = once('ambRoad', () => {
    const g = new THREE.Group();
    put(g, rbox(6.6, 0.16, 2.6, 0.08), new THREE.MeshStandardMaterial({color: '#3A2A45', roughness: 0.9}));
    for (let i = 0; i < 4; i++) put(g, rbox(0.8, 0.02, 0.12, 0.01), new THREE.MeshBasicMaterial({color: '#F6C945'}), [-2.3 + i * 1.5, 0.09, 1.05], [0, 0, 0], false);
    return g;
  });
  const r = ramp(f, a - 8, 10);
  road.position.set(to[0], to[1] - 0.09 * s, to[2]);
  road.rotation.set(0, ry, 0);
  road.scale.setScalar(Math.max(0.001, s * r));
  road.visible = r > 0.01;
  return G(road, amb);
};
