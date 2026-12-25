// Babak yang sama bentuknya dalam semua video 3D: "5 perkara", penutup Dr. Azren, senarai plak dan label nama.
import React from 'react';
import {interpolate, useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {Actor} from '../../avatar3d/actor';
import {CAST} from '../../avatar3d/cast';
import {confetti, G, once, pop, P3, show, Shot} from '../../avatar3d/kit3d';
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
  if (out !== undefined && f >= out) return null;
  return <Pop at={a} style={{left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center'}}>{children}</Pop>;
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
    const t = text3(label, em, fg, {flat: true, depth: 0.03, maxW: w - 1.75, lineH: 1.1});
    t.position.set(0.68, 0, 0.14);
    g.add(t);
    return g;
  });
/** Tanda betul/salah kecil di bucu plak. */
export const tick3 = (key: string, f: number, a: number, pos: P3, ok = true, s = 0.62) => show(once(`tick|${key}`, () => (ok ? check3() : cross3())), f, a, pos, s, {bob: 0});

/** "Ini lima perkara": Dr. Azren dengan nombor 5 besar. */
export const Five3D: React.FC<{p: SceneProps; word: string; aFive: number; set?: SetName; extra?: Actor[]}> = ({p, word, aFive, set = 'studio', extra = []}) => (
  <Shot
    p={p}
    set={set}
    cam={{x: 0, y: 7.45, h: 12.4, pitch: 2}}
    actors={[{preset: CAST.azren, x: -1.55, yaw: 9, talk: true, mood: [[0, 'smile'], [aFive, 'happy']], pose: [[0, 'explain2'], [aFive, 'present']]}, ...extra]}
    extra={(f) => {
      const k = pop(f, aFive, 14);
      const five = once('five', () => text3('5', 5.4, C.yellow, {depth: 0.24, bevel: 0.035}));
      five.position.set(1.75, 7.75, 0.2);
      five.scale.setScalar(Math.max(0.001, k));
      five.rotation.y = (1 - Math.min(1, k)) * 2.2 - 0.16 + 0.05 * Math.sin(f / 14);
      return G(five, show(once(`five|${word}`, () => text3(word, 0.86, '#ffffff', {depth: 0.16, bevel: 0.03, maxW: 3.4})), f, aFive + 6, [1.75, 5.05, 0.5], 1, {rot: [0, -0.12, 0]}));
    }}
  />
);

/** Penutup: Dr. Azren di tengah dengan watak cerita, dua ayat penting, nama dan penafian. */
export const Closing3D: React.FC<{p: SceneProps; lines: {a: number; node: React.ReactNode}[]; aSaya: number; friends: Actor[]; azMood?: Actor['mood']; azPose?: Actor['pose']; set?: SetName; extra?: (f: number) => THREE.Object3D | null}> = ({p, lines, aSaya, friends, azMood, azPose, set = 'studio', extra}) => {
  const f = useCurrentFrame();
  return (
    <Shot
      p={p}
      set={set}
      push={1.04}
      cam={{x: 0, y: 8.5, h: 14.4, pitch: 2}}
      actors={[...friends, {preset: CAST.azren, x: 0, z: 1.3, talk: true, mood: azMood ?? [[0, 'smile'], [aSaya, 'happy']], pose: azPose ?? [[0, 'explain'], [aSaya, 'wave']]}]}
      extra={(k) => G(confetti('penutup', k, aSaya, [0, 7.4, -0.6], 60), extra?.(k))}
    >
      {lines.map((l, i) => <Mid key={i} a={l.a} y={505 + i * 118}>{l.node}</Mid>)}
      <Mid a={aSaya} y={1545}><Pill text="Dr. Azren" bg={C.labelPink} size={58} /></Mid>
      <div style={{position: 'absolute', left: 0, top: 1690, width: 1080, display: 'flex', justifyContent: 'center', opacity: interpolate(f, [aSaya, aSaya + 10], [0, 1], clamp)}}>
        <div style={{background: 'rgba(25,16,70,.62)', borderRadius: 24, padding: '8px 26px'}}><Txt size={30} color="#fff">Video ini untuk pendidikan, bukan diagnosis.</Txt></div>
      </div>
    </Shot>
  );
};
