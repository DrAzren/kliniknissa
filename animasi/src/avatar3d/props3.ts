// Prop 3D bergaya tanah liat: bulat, tebal, warna palet. Setiap fungsi membina satu prop berpusat di asalan, kira-kira 1.6 unit lebar.
import * as THREE from 'three';
import {ell, SDF, smax, smin, surfaceNets, sweep, catmull, V3} from './geo';
import {cigarette, heart} from './props';
import {put, rbox} from './sets';
import {text3} from './text3';
import {toGeo} from './three-util';

type P3 = [number, number, number];
const mats = new Map<string, THREE.Material>();
export const M = (c: string, r = 0.58, extra?: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial => {
  const k = `${c}|${r}|${extra ? JSON.stringify(extra) : ''}`;
  let m = mats.get(k) as THREE.MeshStandardMaterial | undefined;
  if (!m) mats.set(k, (m = new THREE.MeshStandardMaterial({color: c, roughness: r, ...extra})));
  return m;
};
export const F = (c: string, o = 1): THREE.MeshBasicMaterial => {
  const k = `f${c}|${o}`;
  let m = mats.get(k) as THREE.MeshBasicMaterial | undefined;
  if (!m) mats.set(k, (m = new THREE.MeshBasicMaterial({color: c, transparent: o < 1, opacity: o, depthWrite: o === 1})));
  return m;
};
export const sph = (r: number) => new THREE.SphereGeometry(r, 28, 20);
export const cyl = (r0: number, r1: number, h: number, n = 36) => new THREE.CylinderGeometry(r0, r1, h, n);
export const caps = (r: number, l: number) => new THREE.CapsuleGeometry(r, l, 8, 20);
export const tor = (R: number, r: number, arc = Math.PI * 2) => new THREE.TorusGeometry(R, r, 14, 56, arc);
export const lathe = (pts: [number, number][], n = 40) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n);
export const tube = (pts: P3[], r: number, n = 48) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n, r, 12);
export const extrude = (pts: [number, number][], depth: number, bevel = 0.05) => {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, y]) => new THREE.Vector2(x, y))), {depth, bevelEnabled: bevel > 0, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 4, curveSegments: 16});
  g.translate(0, 0, -depth / 2);
  return g;
};
const g0 = () => new THREE.Group();
const X90: P3 = [Math.PI / 2, 0, 0];

/* ---------- tanda ---------- */
export const check3 = (r = 0.5, c = '#2BB3A3') => {
  const g = g0();
  put(g, cyl(r, r, 0.18), M(c, 0.5), [0, 0, 0], X90);
  put(g, caps(r * 0.12, r * 0.42), F('#ffffff'), [-r * 0.3, -r * 0.1, 0.12], [0, 0, Math.PI / 4], false);
  put(g, caps(r * 0.12, r * 0.86), F('#ffffff'), [r * 0.14, r * 0.05, 0.12], [0, 0, -Math.PI / 4.4], false);
  return g;
};
export const cross3 = (r = 0.5, c = '#E5404B') => {
  const g = g0();
  put(g, cyl(r, r, 0.18), M(c, 0.5), [0, 0, 0], X90);
  for (const s of [-1, 1]) put(g, caps(r * 0.13, r * 0.95), F('#ffffff'), [0, 0, 0.12], [0, 0, (s * Math.PI) / 4], false);
  return g;
};
/** Dua anak panah melengkung (bergilir / tukar). */
export const cycle3 = (a = '#2BB3A3', b = '#F6C945') => {
  const g = g0();
  [a, b].forEach((c, i) => {
    const q = g0();
    put(q, tor(0.7, 0.11, Math.PI * 0.72), M(c, 0.5));
    const e = Math.PI * 0.76;
    put(q, new THREE.ConeGeometry(0.27, 0.46, 24), M(c, 0.5), [Math.cos(e) * 0.7, Math.sin(e) * 0.7, 0], [0, 0, e + 0.12]);
    q.rotation.z = i * Math.PI;
    g.add(q);
  });
  return g;
};
export const arrowUp3 = (c = '#2BB3A3') => {
  const g = g0();
  put(g, extrude([[-0.24, -0.8], [0.24, -0.8], [0.24, 0.1], [0.58, 0.1], [0, 0.85], [-0.58, 0.1], [-0.24, 0.1]], 0.22, 0.06), M(c, 0.5));
  return g;
};

/* ---------- masa ---------- */
export const clock3 = (rim = '#E4629F', bells = false) => {
  const g = g0();
  put(g, cyl(0.78, 0.78, 0.26), M(rim, 0.5), [0, 0, 0], X90);
  put(g, cyl(0.64, 0.64, 0.04), M('#ffffff', 0.7), [0, 0, 0.13], X90);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    put(g, rbox(i % 3 ? 0.035 : 0.06, i % 3 ? 0.08 : 0.13, 0.02, 0.01), F('#1E1A4A'), [Math.sin(a) * 0.53, Math.cos(a) * 0.53, 0.155], [0, 0, -a], false);
  }
  const hand = (l: number, w: number, z: number, c: string) => {
    const h = g0();
    put(h, rbox(w, l, 0.03, 0.015), F(c), [0, l / 2 - 0.05, 0], [0, 0, 0], false);
    h.position.z = z;
    g.add(h);
    return h;
  };
  g.userData.hands = [hand(0.34, 0.085, 0.17, '#1E1A4A'), hand(0.48, 0.06, 0.185, '#E4629F')];
  put(g, sph(0.06), F('#1E1A4A'), [0, 0, 0.19], [0, 0, 0], false);
  if (bells) {
    for (const s of [-1, 1]) {
      put(g, new THREE.SphereGeometry(0.27, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), M('#F6C945', 0.35), [0.46 * s, 0.72, 0], [0, 0, -0.55 * s]);
      put(g, caps(0.06, 0.24), M('#4A4470', 0.5), [0.45 * s, -0.82, 0], [0, 0, 0.5 * s]);
    }
    put(g, tor(0.17, 0.045, Math.PI), M('#4A4470', 0.5), [0, 0.86, 0]);
  }
  return g;
};
export const setClock = (g: THREE.Object3D, hours: number) => {
  const [h, m] = g.userData.hands as THREE.Object3D[];
  h.rotation.z = -(hours / 12) * Math.PI * 2;
  m.rotation.z = -(hours % 1) * Math.PI * 2;
  return g;
};
export const hourglass3 = () => {
  const g = g0();
  const glass = new THREE.MeshStandardMaterial({color: '#DDF0FF', roughness: 0.08, transparent: true, opacity: 0.42, depthWrite: false});
  put(g, lathe([[0.42, 0.68], [0.42, 0.42], [0.3, 0.2], [0.07, 0], [0.3, -0.2], [0.42, -0.42], [0.42, -0.68]]), glass, [0, 0, 0], [0, 0, 0], false);
  put(g, lathe([[0, -0.66], [0.36, -0.66], [0.36, -0.46], [0.2, -0.3], [0, -0.22]]), M('#F2A93D', 0.9));
  put(g, lathe([[0.02, 0.04], [0.2, 0.2], [0.27, 0.32], [0, 0.32]]), M('#F2A93D', 0.9));
  put(g, cyl(0.022, 0.022, 0.42, 8), M('#F2A93D', 0.9), [0, -0.1, 0]);
  for (const s of [-1, 1]) put(g, cyl(0.55, 0.55, 0.14), M('#7C5AC8', 0.5), [0, 0.74 * s, 0]);
  for (const s of [-1, 1]) put(g, cyl(0.045, 0.045, 1.4, 12), M('#9C7CE0', 0.5), [0.48 * s, 0, 0]);
  return g;
};
/** Helaian kalendar dengan kepala berwarna; `big` = nombor/teks besar, `top` = tulisan kepala. */
export const dayCard = (big: string, top = 'HARI', head = '#E4629F', w = 1.35, h = 1.5, fg = '#1E1A4A') => {
  const g = g0();
  put(g, rbox(w, h, 0.2, 0.16), M('#ffffff', 0.65));
  put(g, rbox(w, 0.44, 0.24, 0.14), M(head, 0.55), [0, h / 2 - 0.22, 0.005]);
  const t = text3(top, 0.33, '#ffffff', {flat: true, depth: 0.02, maxW: w - 0.3});
  t.position.set(0, h / 2 - 0.23, 0.13);
  g.add(t);
  const b = text3(big, h * 0.72, fg, {flat: true, depth: 0.02, maxW: w - 0.26});
  b.position.set(0, -0.2, 0.11);
  g.add(b);
  for (const s of [-1, 1]) put(g, caps(0.05, 0.18), M('#C9C4E6', 0.35, {metalness: 0.4}), [s * w * 0.27, h / 2 + 0.05, 0]);
  return g;
};
/** Kalendar bulan dengan satu tarikh dibulatkan. */
export const monthCard = (head = '#E4629F', hot = 11, w = 2.1, h = 1.9) => {
  const g = g0();
  put(g, rbox(w, h, 0.2, 0.18), M('#ffffff', 0.65));
  put(g, rbox(w, 0.44, 0.24, 0.16), M(head, 0.55), [0, h / 2 - 0.22, 0.005]);
  for (const s of [-1, 1]) put(g, caps(0.055, 0.2), M('#C9C4E6', 0.35, {metalness: 0.4}), [s * w * 0.28, h / 2 + 0.05, 0]);
  const cw = (w - 0.36) / 6, ch = (h - 0.78) / 4;
  for (let i = 0; i < 24; i++) {
    const x = -w / 2 + 0.18 + cw * ((i % 6) + 0.5), y = h / 2 - 0.62 - ch * (Math.floor(i / 6) + 0.5);
    put(g, rbox(cw * 0.6, ch * 0.62, 0.03, 0.03), F(i === hot ? '#F6C945' : '#D9D3F2'), [x, y, 0.11], [0, 0, 0], false);
    if (i === hot) {
      const r = put(g, tor(cw * 0.62, 0.045), F('#E5404B'), [x, y, 0.15], [0, 0, 0], false);
      r.name = 'ring';
    }
  }
  return g;
};

/* ---------- badan & perubatan ---------- */
export const capsule3 = (a = '#E4629F', b = '#FFF4E0') => {
  const g = g0();
  const half = (c: string, s: number) => {
    const q = g0();
    put(q, cyl(0.26, 0.26, 0.42), M(c, 0.3), [0, 0.21, 0]);
    put(q, new THREE.SphereGeometry(0.26, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), M(c, 0.3), [0, 0.42, 0]);
    q.rotation.z = s > 0 ? 0 : Math.PI;
    return q;
  };
  g.add(half(a, 1), half(b, -1));
  g.rotation.z = -0.7;
  const o = g0();
  g.position.set(-0.18, 0.12, 0);
  o.add(g);
  const t = put(o, lathe([[0, -0.1], [0.24, -0.1], [0.3, -0.04], [0.3, 0.04], [0.24, 0.1], [0, 0.1]]), M('#8FD3F4', 0.5), [0.5, -0.36, 0.14], [1.1, 0, 0.2]);
  t.castShadow = true;
  return o;
};
export const bottle3 = (label = 'B12', body = '#E58A2E') => {
  const g = g0();
  put(g, lathe([[0, -0.75], [0.44, -0.75], [0.5, -0.68], [0.5, 0.26], [0.42, 0.4], [0.32, 0.44], [0, 0.44]]), M(body, 0.25));
  put(g, cyl(0.38, 0.38, 0.32), M('#ffffff', 0.55), [0, 0.58, 0]);
  put(g, cyl(0.512, 0.512, 0.6), M('#FFFDF7', 0.7), [0, -0.2, 0]);
  const t = text3(label, 0.46, '#C2453F', {flat: true, depth: 0.02, maxW: 0.78});
  t.position.set(0, -0.2, 0.5);
  g.add(t);
  return g;
};
/** Kelenjar tiroid bentuk rama-rama di atas tiub nafas. */
export const thyroid3 = () => {
  const g = g0();
  put(g, cyl(0.2, 0.2, 1.7), M('#F3D9CF', 0.6), [0, 0, -0.16]);
  for (let i = 0; i < 6; i++) put(g, tor(0.205, 0.045), M('#E9BFB2', 0.6), [0, -0.7 + i * 0.28, -0.16], X90);
  const lobe = (s: number): SDF => {
    const a = ell([0.42 * s, 0.24, 0], [0.24, 0.5, 0.2]), b = ell([0.4 * s, -0.2, 0], [0.27, 0.36, 0.22]);
    return (x, y, z) => smin(a(x, y, z), b(x, y, z), 0.15);
  };
  const l = lobe(1), r = lobe(-1), mid = ell([0, -0.22, 0.06], [0.34, 0.15, 0.15]);
  const m = surfaceNets((x, y, z) => smin(Math.min(l(x, y, z), r(x, y, z)), mid(x, y, z), 0.14), [-0.9, -0.75, -0.4], [0.9, 0.95, 0.45], 0.045);
  put(g, toGeo(m), M('#D9546A', 0.42));
  return g;
};
export const lungs3 = () => {
  const g = g0();
  const f = (s: number): SDF => {
    const a = ell([0.42 * s, -0.14, 0], [0.36, 0.62, 0.26], 2.2), b = ell([0.3 * s, 0.24, 0], [0.22, 0.4, 0.2]);
    const cut = ell([0.02 * s, -0.42, 0.05], [0.22, 0.4, 0.4]);
    return (x, y, z) => smax(smin(a(x, y, z), b(x, y, z), 0.15), -cut(x, y, z), 0.08);
  };
  const l = f(1), r = f(-1);
  put(g, toGeo(surfaceNets((x, y, z) => Math.min(l(x, y, z), r(x, y, z)), [-0.95, -0.95, -0.4], [0.95, 0.8, 0.4], 0.045)), M('#EE7F93', 0.5));
  put(g, tube([[0, 0.95, 0], [0, 0.6, 0], [0, 0.42, 0]], 0.09), M('#F8E3DA', 0.6));
  for (const s of [-1, 1]) put(g, tube([[0, 0.46, 0.02], [0.14 * s, 0.28, 0.1], [0.3 * s, 0.1, 0.18]], 0.07), M('#F8E3DA', 0.6));
  return g;
};
export const crackHeart = () => {
  const g = g0();
  g.add(heart('#E5404B', 0.24));
  put(g, extrude([[-0.02, 0.44], [0.13, 0.16], [-0.06, 0.06], [0.1, -0.3], [0.0, -0.3], [-0.18, 0.02], [0.02, 0.12], [-0.1, 0.4]], 0.06, 0.01), F('#5E1024'), [0, 0, 0.22], [0, 0, 0], false);
  return g;
};
export const brain3 = () => {
  const e = ell([0, 0, 0], [0.86, 0.68, 0.74], 2.2), t = ell([0, -0.62, -0.3], [0.2, 0.4, 0.2]), c = ell([0, -0.46, -0.42], [0.5, 0.26, 0.32]);
  const f: SDF = (x, y, z) => {
    let d = e(x, y, z);
    d -= 0.055 * Math.sin(8.5 * x * Math.sign(x) + 3.4 * Math.sin(5.2 * y + 2.1 * z)) * Math.cos(6.5 * z + 2.6 * Math.sin(4.6 * y));
    d = smax(d, -(Math.abs(x) - 0.035 - 0.02 * Math.sin(9 * y)) * 0.8 + (y < -0.3 ? -9 : 0), 0.09);
    d = smin(d, c(x, y, z) - 0.02 * Math.sin(26 * y), 0.05);
    return smin(d, t(x, y, z), 0.08);
  };
  const g = g0();
  put(g, toGeo(surfaceNets(f, [-1.05, -1.1, -1], [1.05, 0.85, 0.95], 0.04)), M('#F08FA8', 0.45));
  return g;
};
export const thermo3 = () => {
  const g = g0();
  put(g, caps(0.17, 1.15), M('#ffffff', 0.35), [0, 0.15, 0]);
  put(g, sph(0.3), M('#E5404B', 0.3), [0, -0.55, 0]);
  put(g, rbox(0.12, 0.95, 0.08, 0.05), F('#E5404B'), [0, -0.02, 0.14], [0, 0, 0], false);
  for (let i = 0; i < 5; i++) put(g, rbox(0.1, 0.035, 0.03, 0.01), F('#8A84B8'), [0.11, -0.1 + i * 0.2, 0.15], [0, 0, 0], false);
  g.rotation.z = -0.45;
  const o = g0();
  o.add(g);
  return o;
};
export const clipboard3 = (n = 4) => {
  const g = g0();
  put(g, rbox(1.55, 2.0, 0.14, 0.14), M('#B98663', 0.7));
  put(g, rbox(1.32, 1.7, 0.06, 0.06), M('#ffffff', 0.8), [0, -0.06, 0.09]);
  put(g, rbox(0.6, 0.24, 0.18, 0.08), M('#B9B4D6', 0.3, {metalness: 0.5}), [0, 0.94, 0.1]);
  const ck: THREE.Object3D[] = [];
  for (let i = 0; i < n; i++) {
    const y = 0.5 - i * 0.38;
    put(g, rbox(0.62, 0.09, 0.02, 0.03), F('#CFC8EC'), [0.18, y, 0.13], [0, 0, 0], false);
    const c = check3(0.15);
    c.position.set(-0.4, y, 0.15);
    ck.push(c);
    g.add(c);
  }
  g.userData.checks = ck;
  return g;
};

/* ---------- merokok ---------- */
export const vape3 = (c = '#5B6EE0') => {
  const g = g0();
  put(g, rbox(0.52, 1.45, 0.34, 0.16), M(c, 0.32, {metalness: 0.15}));
  put(g, rbox(0.3, 0.34, 0.22, 0.09), M('#25233A', 0.45), [0, 0.84, 0]);
  put(g, rbox(0.3, 0.52, 0.04, 0.1), M('#BFD0FF', 0.15), [0, 0.22, 0.17]);
  put(g, sph(0.055), F('#7CFFD6'), [0, -0.3, 0.18], [0, 0, 0], false);
  put(g, rbox(0.2, 0.05, 0.04, 0.02), M('#25233A'), [0, -0.62, 0.16]);
  return g;
};
export const cigBroken = () => {
  const g = g0();
  const z: P3 = [0, 0, Math.PI / 2];
  const a = g0(), b = g0();
  put(a, cyl(0.2, 0.2, 0.85), M('#E2A35A', 0.8), [-0.85, 0, 0], z);
  put(a, cyl(0.2, 0.2, 0.7), M('#FBF8F4', 0.75), [-0.1, 0, 0], z);
  put(b, cyl(0.2, 0.2, 0.8), M('#FBF8F4', 0.75), [0.5, 0, 0], z);
  put(b, cyl(0.16, 0.19, 0.24), M('#8D8A92', 1), [1.0, 0, 0], [0, 0, -Math.PI / 2]);
  for (let i = 0; i < 9; i++) put(a, sph(0.07), M('#9A6A3C', 0.9), [0.27 + 0.05 * (i % 3), -0.13 + 0.09 * Math.floor(i / 3), 0.08 * ((i % 2) - 0.5)]);
  a.rotation.z = 0.42;
  b.rotation.z = -0.5;
  b.position.set(0.12, 0.16, 0);
  a.position.set(-0.12, 0.16, 0);
  g.add(a, b);
  return g;
};
export const patch3 = () => {
  const g = g0();
  put(g, rbox(1.25, 1.25, 0.1, 0.3), M('#E3AE84', 0.75), [0, 0, 0], [0, 0, 0.2]);
  put(g, rbox(0.78, 0.78, 0.06, 0.2), M('#F4D3B5', 0.8), [0, 0, 0.06], [0, 0, 0.2]);
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + 0.2;
    put(g, sph(0.03), F('#C98F63'), [Math.cos(a) * 0.52, Math.sin(a) * 0.52, 0.055], [0, 0, 0], false);
  }
  return g;
};
export const gum3 = () => {
  const g = g0();
  put(g, rbox(1.65, 1.1, 0.12, 0.14), M('#C9D6EE', 0.28, {metalness: 0.35}));
  for (let i = 0; i < 8; i++) put(g, rbox(0.29, 0.38, 0.2, 0.09), M(i === 5 ? '#93A3C4' : '#ffffff', 0.35), [-0.57 + (i % 4) * 0.38, i < 4 ? 0.26 : -0.26, 0.08]);
  g.rotation.z = -0.1;
  const o = g0();
  o.add(g);
  return o;
};
export const chat3 = () => {
  const g = g0();
  const b = (c: string, x: number, y: number, z: number, s: number, dot: string) => {
    const q = g0();
    put(q, rbox(1.15, 0.78, 0.22, 0.3), M(c, 0.5));
    put(q, new THREE.ConeGeometry(0.17, 0.36, 4), M(c, 0.5), [0.3 * s, -0.46, 0], [Math.PI, 0.78, 0.35 * s]);
    for (const k of [-1, 0, 1]) put(q, sph(0.085), F(dot), [k * 0.27, 0, 0.13], [0, 0, 0], false);
    q.position.set(x, y, z);
    g.add(q);
  };
  b('#6157C5', -0.24, 0.26, 0, -1, '#ffffff');
  b('#F6C945', 0.26, -0.22, 0.22, 1, '#1E1A4A');
  return g;
};
export const coffee3 = (c = '#E4629F') => {
  const g = g0();
  put(g, lathe([[0, -0.52], [0.34, -0.52], [0.42, -0.44], [0.56, 0.2], [0.58, 0.26], [0.52, 0.26], [0.5, 0.2], [0, 0.18]]), M(c, 0.4));
  put(g, cyl(0.5, 0.5, 0.03), M('#5B3420', 0.35), [0, 0.19, 0]);
  put(g, tor(0.22, 0.07), M(c, 0.4), [0.62, -0.1, 0]);
  put(g, lathe([[0, -0.6], [0.6, -0.6], [0.84, -0.5], [0.84, -0.46], [0.6, -0.54], [0, -0.54]]), M('#ffffff', 0.5));
  for (const s of [-1, 0, 1]) put(g, tube([[0.2 * s, 0.38, 0], [0.2 * s + 0.09, 0.56, 0], [0.2 * s - 0.07, 0.74, 0], [0.2 * s + 0.05, 0.92, 0]], 0.036), F('#ffffff', 0.72), [0, 0, 0], [0, 0, 0], false);
  return g;
};
export const cloud3 = (c = '#6E6A96', bolt = true, rain = false) => {
  const g = g0();
  const m = M(c, 0.8);
  ([[-0.52, 0, 0.34], [-0.12, 0.22, 0.46], [0.38, 0.1, 0.4], [0.72, -0.06, 0.26], [0.08, -0.1, 0.38], [-0.76, -0.1, 0.22]] as const).forEach(([x, y, r]) => put(g, sph(r), m, [x, y + 0.3, 0]));
  if (bolt) put(g, extrude([[0.12, 0.05], [-0.24, -0.46], [-0.02, -0.46], [-0.16, -0.92], [0.3, -0.32], [0.06, -0.32], [0.3, 0.05]], 0.14, 0.03), M('#F6C945', 0.35, {emissive: '#7a5a00'}), [0, 0, 0.18]);
  if (rain) for (let i = 0; i < 5; i++) put(g, caps(0.045, 0.2), M('#6EC3F4', 0.2), [-0.55 + i * 0.28, -0.3 - (i % 2) * 0.28, 0.1], [0, 0, -0.2]);
  return g;
};
/** Bateri; `userData.set(0..1)` mengubah aras dan warna. */
export const battery3 = () => {
  const g = g0();
  put(g, rbox(1.2, 2.2, 0.5, 0.24), M('#F4F1FB', 0.5));
  put(g, rbox(0.46, 0.22, 0.34, 0.08), M('#CFC8EC', 0.5), [0, 1.17, 0]);
  put(g, rbox(0.94, 1.94, 0.1, 0.14), M('#2A2260', 0.7), [0, 0, 0.23]);
  const bars = [0, 1, 2, 3].map((i) => put(g, rbox(0.76, 0.36, 0.1, 0.08), new THREE.MeshBasicMaterial({color: '#fff'}), [0, -0.67 + i * 0.45, 0.28], [0, 0, 0], false));
  g.userData.set = (u: number) => {
    const n = u * 4;
    const c = u < 0.3 ? '#FF5C6C' : u < 0.6 ? '#F6C945' : '#4BE0A4';
    bars.forEach((b, i) => {
      const k = Math.max(0, Math.min(1, n - i));
      b.visible = k > 0.03;
      b.scale.y = Math.max(0.05, k);
      (b.material as THREE.MeshBasicMaterial).color.set(c);
    });
  };
  return g;
};
export const flag3 = (c = '#E4629F') => {
  const g = g0();
  put(g, cyl(0.055, 0.055, 2.5, 14), M('#ffffff', 0.4), [0, 1.25, 0]);
  put(g, sph(0.1), M('#F6C945', 0.3), [0, 2.54, 0]);
  const pts: V3[] = [];
  for (let i = 0; i <= 14; i++) pts.push([0.05 + i * 0.085, 2.05 + 0.06 * Math.sin(i * 0.55), 0.09 * Math.sin(i * 0.6)]);
  put(g, toGeo(sweep(pts, {segs: 12, up: [0, 1, 0], size: () => [0.03, 0.38], caps: true})), M(c, 0.6));
  return g;
};
export const wind3 = (c = '#BFE9FF') => {
  const g = g0();
  const w = (y: number, l: number, r: number, s: number) => {
    const p: P3[] = [[-l, y, 0], [-l * 0.4, y + 0.03, 0], [l * 0.35, y, 0]];
    for (let i = 1; i <= 7; i++) {
      const a = -Math.PI / 2 + (i / 7) * Math.PI * 1.35;
      p.push([l * 0.35 + Math.cos(a) * r, y + s * (r + Math.sin(a) * r), 0]);
    }
    put(g, tube(p, 0.075, 70), M(c, 0.4));
  };
  w(0.2, 0.75, 0.26, 1);
  w(-0.08, 0.9, 0.2, 1);
  w(-0.32, 0.6, 0.2, -1);
  return g;
};
export const glass3 = () => {
  const g = g0();
  const gm = new THREE.MeshStandardMaterial({color: '#E4F5FF', roughness: 0.06, transparent: true, opacity: 0.38, depthWrite: false});
  put(g, lathe([[0, -0.66], [0.4, -0.66], [0.42, -0.2], [0.4, 0.24], [0.33, 0.5], [0, 0.5]]), M('#5BB8F2', 0.12, {transparent: true, opacity: 0.88}));
  put(g, lathe([[0, -0.74], [0.45, -0.74], [0.54, 0.8], [0.5, 0.8], [0.42, -0.66], [0, -0.66]]), gm, [0, 0, 0], [0, 0, 0], false);
  put(g, cyl(0.42, 0.42, 0.02), M('#9ADBFF', 0.1), [0, 0.38, 0]);
  put(g, caps(0.045, 1.5), M('#E4629F', 0.4), [0.18, 0.42, 0], [0, 0, -0.24]);
  return g;
};
export const ball3 = (r = 0.62) => {
  const g = g0();
  put(g, sph(r), M('#ffffff', 0.45));
  const p = new THREE.IcosahedronGeometry(r, 0).getAttribute('position');
  const seen = new Set<string>();
  for (let i = 0; i < p.count; i++) {
    const v = new THREE.Vector3().fromBufferAttribute(p, i);
    const k = v.toArray().map((q) => q.toFixed(2)).join();
    if (seen.has(k)) continue;
    seen.add(k);
    const o = put(g, new THREE.CylinderGeometry(r * 0.3, r * 0.3, 0.02, 5), M('#2A2446', 0.5), [0, 0, 0], [0, 0, 0], false);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), v.normalize());
    o.position.copy(v.multiplyScalar(r * 0.985));
  }
  g.rotation.set(0.35, 0.3, 0);
  const o = g0();
  o.add(g);
  return o;
};

/* ---------- kenderaan & tempat ---------- */
export const ambulance3 = () => {
  const g = g0();
  const w = M('#ffffff', 0.35);
  put(g, rbox(3.3, 2.0, 1.7, 0.26), w, [-0.55, 1.62, 0]);
  put(g, extrude([[0.9, 0.66], [2.42, 0.66], [2.42, 1.36], [2.06, 1.52], [1.62, 2.4], [0.9, 2.4]], 1.5, 0.1), w);
  for (const s of [1, -1]) put(g, extrude([[1.12, 1.5], [1.86, 1.5], [1.52, 2.2], [1.12, 2.2]], 0.03, 0.03), M('#3A4C86', 0.12), [0, 0, 0.86 * s]);
  put(g, rbox(0.06, 0.92, 1.32, 0.03), M('#3A4C86', 0.12), [1.96, 1.98, 0], [0, 0, 0.465]);
  put(g, rbox(4.5, 0.3, 1.74, 0.08), M('#E5404B', 0.45), [0.1, 1.02, 0]);
  for (const s of [1, -1]) {
    put(g, rbox(0.34, 1.05, 0.06, 0.06), M('#E5404B', 0.45), [-0.95, 1.95, 0.86 * s]);
    put(g, rbox(1.05, 0.34, 0.06, 0.06), M('#E5404B', 0.45), [-0.95, 1.95, 0.87 * s]);
    put(g, rbox(0.62, 0.5, 0.05, 0.08), M('#3A4C86', 0.12), [0.45, 2.05, 0.86 * s]);
  }
  for (const x of [-1.35, 1.45]) for (const s of [1, -1]) {
    put(g, cyl(0.48, 0.48, 0.34), M('#26233A', 0.7), [x, 0.48, 0.74 * s], X90);
    put(g, cyl(0.22, 0.22, 0.36), M('#CFCBE4', 0.35), [x, 0.48, 0.745 * s], X90);
  }
  put(g, sph(0.13), F('#FFE9A8'), [2.5, 1.06, 0.5], [0, 0, 0], false);
  put(g, rbox(0.9, 0.12, 0.5, 0.05), M('#4A4470'), [0.2, 2.66, 0]);
  const l = [-1, 1].map((s) => put(g, rbox(0.36, 0.26, 0.4, 0.1), new THREE.MeshBasicMaterial({color: '#fff'}), [0.2 + 0.22 * s, 2.82, 0], [0, 0, 0], false));
  g.userData.blink = (f: number) => {
    const on = Math.floor(f / 5) % 2 === 0;
    (l[0].material as THREE.MeshBasicMaterial).color.set(on ? '#FF4757' : '#7A1E33');
    (l[1].material as THREE.MeshBasicMaterial).color.set(on ? '#2C3E8F' : '#5FA8FF');
  };
  return g;
};
export const house3 = (wall = '#F7D9A8', roof = '#D9546A') => {
  const g = g0();
  put(g, rbox(1.5, 1.05, 1.1, 0.08), M(wall, 0.75), [0, -0.25, 0]);
  put(g, extrude([[-0.98, 0], [0.98, 0], [0, 0.82]], 1.2, 0.06), M(roof, 0.6), [0, 0.27, 0]);
  put(g, rbox(0.36, 0.62, 0.08, 0.06), M('#8A5A3C', 0.6), [0.32, -0.46, 0.55]);
  put(g, rbox(0.42, 0.38, 0.08, 0.05), M('#8FD3F4', 0.2), [-0.36, -0.2, 0.55]);
  put(g, rbox(0.22, 0.42, 0.22, 0.04), M('#B98663', 0.7), [0.5, 0.92, -0.1]);
  return g;
};
export const school3 = () => {
  const g = g0();
  put(g, rbox(2.1, 1.05, 0.7, 0.06), M('#FFF1D2', 0.75), [0, -0.22, 0]);
  put(g, rbox(0.72, 1.45, 0.82, 0.06), M('#FFE2A8', 0.75), [0, -0.02, 0.03]);
  put(g, extrude([[-0.5, 0], [0.5, 0], [0, 0.42]], 0.86, 0.04), M('#3E8FC9', 0.55), [0, 0.72, 0.03]);
  put(g, rbox(2.2, 0.14, 0.78, 0.05), M('#3E8FC9', 0.55), [0, 0.34, -0.02]);
  put(g, rbox(0.34, 0.5, 0.06, 0.05), M('#8A5A3C', 0.6), [0, -0.48, 0.45]);
  for (const x of [-0.82, -0.52, 0.52, 0.82]) for (const y of [0.08, -0.36]) put(g, rbox(0.2, 0.24, 0.05, 0.03), M('#7CC4F5', 0.2), [x, y, 0.35]);
  const c = clock3('#E4629F');
  c.scale.setScalar(0.22);
  c.position.set(0, 0.36, 0.46);
  g.add(c);
  return g;
};
export const pin3 = (c = '#E5404B') => {
  const g = g0();
  put(g, lathe([[0, -0.78], [0.1, -0.6], [0.42, 0.08], [0.5, 0.34], [0.44, 0.6], [0.26, 0.78], [0, 0.84]]), M(c, 0.35));
  put(g, sph(0.2), M('#ffffff', 0.4), [0, 0.34, 0.36]);
  put(g, cyl(0.42, 0.42, 0.05), M('#CFC8EC', 0.7), [0, -0.82, 0]);
  return g;
};
export const keys3 = () => {
  const g = g0();
  put(g, tor(0.36, 0.055), M('#D7D9E4', 0.22, {metalness: 0.6}), [0, 0.5, 0]);
  const k = (c: string, r: number, z: number) => {
    const q = g0();
    const m = M(c, 0.28, {metalness: 0.45});
    put(q, tor(0.2, 0.085), m, [0, -0.22, 0]);
    put(q, rbox(0.13, 0.85, 0.09, 0.03), m, [0, -0.8, 0]);
    put(q, rbox(0.24, 0.1, 0.09, 0.02), m, [0.1, -1.0, 0]);
    put(q, rbox(0.2, 0.1, 0.09, 0.02), m, [0.08, -1.16, 0]);
    q.position.set(0, 0.32, z);
    q.rotation.z = r;
    g.add(q);
  };
  k('#F2B93B', -0.42, 0.06);
  k('#C6CBDD', 0.34, -0.04);
  const o = g0();
  g.position.y = 0.2;
  o.add(g);
  return o;
};
export const signpost3 = () => {
  const g = g0();
  const wood = M('#A8744A', 0.8);
  put(g, cyl(0.15, 0.17, 7.2, 20), wood, [0, 3.6, 0]);
  const arrow = (s: number, y: number, c: string) => {
    const q = put(g, extrude([[-1.0, -0.36], [0.95, -0.36], [1.4, 0], [0.95, 0.36], [-1.0, 0.36]].map(([x, yy]) => [x * s, yy] as [number, number]), 0.16, 0.05), M(c, 0.6), [0.35 * s, y, 0.22], [0, 0, 0.05 * s]);
    const t = text3('?', 0.85, '#ffffff', {flat: true, depth: 0.04});
    t.position.set(0, 0, 0.15);
    q.add(t);
  };
  arrow(1, 6.5, '#E4629F');
  arrow(-1, 5.6, '#4E8FB5');
  put(g, sph(0.2), wood, [0, 7.25, 0]);
  return g;
};

/* ---------- rumah ---------- */
export const pot3 = (burnt = false) => {
  const g = g0();
  const m = M(burnt ? '#8E93A6' : '#D9546A', 0.35, {metalness: burnt ? 0.35 : 0.1});
  put(g, lathe([[0, -0.6], [0.78, -0.6], [0.9, -0.5], [0.92, 0.42], [1.0, 0.5], [0.96, 0.54], [0.84, 0.46], [0.82, -0.42], [0, -0.44]]), m);
  put(g, cyl(0.84, 0.84, 0.04), M(burnt ? '#17131A' : '#F0A84B', burnt ? 1 : 0.4), [0, burnt ? 0.2 : 0.3, 0]);
  for (const s of [-1, 1]) put(g, tor(0.2, 0.07), M('#2A2446', 0.5), [1.08 * s, 0.2, 0], X90);
  if (burnt) for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2, y = -0.42 + 0.3 * Math.abs(Math.sin(i * 2.3));
    const b = put(g, sph(0.24), M('#1B1620', 1), [Math.sin(a) * 0.84, y, Math.cos(a) * 0.84], [0, 0, 0], false);
    b.scale.set(1, 1.25, 0.45);
    b.rotation.y = a;
  }
  if (!burnt) for (let i = 0; i < 7; i++) put(g, sph(0.13), M(['#3FAF6E', '#E8623C', '#F6E3B0'][i % 3], 0.6), [Math.cos(i * 2.4) * 0.5, 0.35, Math.sin(i * 2.4) * 0.5]);
  return g;
};
/** Senduk: hujung pemegang di asalan (dalam genggaman), kepala ke +y. */
export const ladle3 = () => {
  const g = g0();
  put(g, cyl(0.05, 0.05, 1.7, 14), M('#B98663', 0.7), [0, 0.55, 0]);
  const b = put(g, new THREE.SphereGeometry(0.24, 24, 14), M('#B98663', 0.7), [0, 1.45, 0]);
  b.scale.set(1, 1.25, 0.45);
  return g;
};
export const plate3 = () => {
  const g = g0();
  put(g, lathe([[0, -0.08], [0.5, -0.08], [0.72, 0.04], [0.72, 0.08], [0.48, -0.02], [0, -0.02]]), M('#ffffff', 0.4), [0, 0, 0], X90);
  put(g, tor(0.6, 0.03), M('#4E8FB5', 0.5), [0, 0, 0.07]);
  const r = put(g, sph(0.34), M('#FFF8E8', 0.9), [-0.1, 0.06, 0.06]);
  r.scale.z = 0.5;
  put(g, sph(0.13), M('#F6A93B', 0.4), [0.22, -0.16, 0.12]);
  put(g, sph(0.12), M('#3FAF6E', 0.7), [-0.24, -0.26, 0.1]);
  const met = M('#D7D9E4', 0.22, {metalness: 0.6});
  put(g, caps(0.045, 1.0), met, [0.98, -0.12, 0]);
  const sp = put(g, sph(0.16), met, [0.98, 0.56, 0]);
  sp.scale.set(1, 1.35, 0.35);
  put(g, caps(0.045, 1.0), met, [-0.98, -0.12, 0]);
  for (const k of [-1, 0, 1]) put(g, caps(0.03, 0.34), met, [-0.98 + k * 0.1, 0.6, 0]);
  put(g, rbox(0.28, 0.1, 0.06, 0.04), met, [-0.98, 0.42, 0]);
  return g;
};
export const bed3 = (blanket = '#7C8BE8', s = 1) => {
  const g = g0();
  const wood = M('#C08B5C', 0.7);
  put(g, rbox(2.0, 0.26, 1.0, 0.08), wood, [0, -0.35, 0]);
  put(g, rbox(0.16, 1.15, 1.04, 0.07), wood, [-1.0, -0.02, 0]);
  put(g, rbox(0.14, 0.6, 1.04, 0.06), wood, [1.0, -0.26, 0]);
  put(g, rbox(1.84, 0.28, 0.92, 0.12), M('#ffffff', 0.85), [0.02, -0.13, 0]);
  put(g, rbox(1.22, 0.32, 0.98, 0.14), M(blanket, 0.85), [0.36, -0.08, 0]);
  put(g, rbox(0.46, 0.22, 0.72, 0.1), M('#FFE9F1', 0.85), [-0.66, 0.08, 0]);
  g.scale.setScalar(s);
  const o = g0();
  o.add(g);
  return o;
};
export const moon3 = (r = 0.4, c = '#F6D365') => {
  // bulatan jejari r tolak bulatan jejari q yang beralih d ke kanan
  const q = r * 0.84, d = r * 0.52, a = Math.acos((r * r + d * d - q * q) / (2 * r * d));
  const b = Math.atan2(r * Math.sin(a), r * Math.cos(a) - d);
  const s = new THREE.Shape();
  s.absarc(0, 0, r, a, Math.PI * 2 - a, false);
  s.absarc(d, 0, q, Math.PI * 2 - b, b, true);
  const g = new THREE.ExtrudeGeometry(s, {depth: 0.1, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 4, curveSegments: 30});
  const o = g0();
  put(o, g, M(c, 0.45, {emissive: '#5a4300'}), [0, 0, 0], [0, 0, 0.42]);
  return o;
};
export const star3 = (r = 0.3, c = '#F6C945') => {
  const p: [number, number][] = [];
  for (let i = 0; i < 10; i++) {
    const a = Math.PI / 2 + (i / 10) * Math.PI * 2, k = i % 2 ? 0.5 : 1;
    p.push([Math.cos(a) * r * k, Math.sin(a) * r * k]);
  }
  const o = g0();
  put(o, extrude(p, 0.1, 0.05), M(c, 0.4, {emissive: '#4a3700'}));
  return o;
};
export const bedMoon = () => {
  const g = g0();
  const b = bed3();
  b.position.y = -0.22;
  const m = moon3(0.32);
  m.position.set(0.45, 0.62, 0);
  const s = star3(0.13);
  s.position.set(-0.2, 0.72, 0);
  const s2 = star3(0.09);
  s2.position.set(-0.55, 0.5, 0);
  g.add(b, m, s, s2);
  return g;
};
/** Beg belanja / bagasi: pemegang di asalan, badan tergantung ke bawah. */
export const shopBag = (c = '#F2B84B') => {
  const g = g0();
  put(g, tube([[-0.3, -0.5, 0], [-0.26, -0.12, 0], [0, 0, 0], [0.26, -0.12, 0], [0.3, -0.5, 0]], 0.035), M('#8A5A3C', 0.7));
  put(g, rbox(1.0, 1.1, 0.5, 0.1), M(c, 0.8), [0, -1.0, 0]);
  put(g, sph(0.2), M('#3FAF6E', 0.7), [-0.2, -0.42, 0]);
  put(g, caps(0.1, 0.5), M('#F7EBD2', 0.8), [0.2, -0.36, 0], [0, 0, -0.25]);
  return g;
};
export const luggage3 = (c = '#6157C5') => {
  const g = g0();
  put(g, rbox(1.35, 1.75, 0.7, 0.2), M(c, 0.5), [0, 1.1, 0]);
  for (const x of [-0.34, 0, 0.34]) put(g, rbox(0.1, 1.5, 0.06, 0.03), M('#7D74DA', 0.5), [x, 1.1, 0.35]);
  put(g, tube([[-0.28, 1.9, -0.1], [-0.28, 3.0, -0.1], [0, 3.12, -0.1], [0.28, 3.0, -0.1], [0.28, 1.9, -0.1]], 0.05), M('#3A3560', 0.4));
  for (const x of [-0.45, 0.45]) put(g, cyl(0.16, 0.16, 0.14), M('#26233A'), [x, 0.16, 0.2], X90);
  return g;
};

/* ---------- sekolah ---------- */
export const uniform3 = () => {
  const g = g0();
  put(g, tube([[0, 0.8, 0], [0.12, 0.94, 0], [0.02, 1.06, 0], [-0.1, 0.98, 0]], 0.03), M('#B9B4D6', 0.3, {metalness: 0.5}));
  put(g, extrude([[-0.2, 0.74], [-0.42, 0.66], [-0.92, 0.0], [-0.7, -0.16], [-0.42, 0.2], [-0.48, -0.42], [0.48, -0.42], [0.42, 0.2], [0.7, -0.16], [0.92, 0.0], [0.42, 0.66], [0.2, 0.74], [0, 0.6]], 0.16, 0.05), M('#ffffff', 0.85));
  put(g, extrude([[-0.38, -0.36], [0.38, -0.36], [0.52, -0.95], [-0.52, -0.95]], 0.12, 0.04), M('#2C93BD', 0.8), [0, 0, -0.03]);
  put(g, rbox(0.2, 0.09, 0.05, 0.02), F('#2C93BD'), [0.2, 0.3, 0.14], [0, 0, 0], false);
  return g;
};
export const book3 = (q = true) => {
  const g = g0();
  for (const s of [-1, 1]) {
    const p = g0();
    put(p, rbox(0.86, 1.1, 0.1, 0.04), M('#E4629F', 0.6), [0.43 * s, 0, -0.05]);
    put(p, rbox(0.8, 1.02, 0.12, 0.04), M('#FFFDF5', 0.8), [0.41 * s, 0, 0.03]);
    for (let i = 0; i < 4; i++) if (!q || s < 0) put(p, rbox(0.52, 0.055, 0.02, 0.01), F('#CFC8EC'), [0.42 * s, 0.32 - i * 0.2, 0.1], [0, 0, 0], false);
    p.rotation.y = -0.28 * s;
    g.add(p);
  }
  if (q) {
    const t = text3('?', 1.0, '#E5404B', {flat: true, depth: 0.04});
    t.position.set(0.42, 0, 0.26);
    t.rotation.y = -0.28;
    g.add(t);
  }
  return g;
};
export const toilet3 = () => {
  const g = g0();
  const w = M('#ffffff', 0.25);
  put(g, rbox(0.95, 0.62, 0.34, 0.1), w, [0, 0.42, -0.3]);
  put(g, rbox(1.02, 0.12, 0.42, 0.05), M('#8FD3F4', 0.4), [0, 0.76, -0.3]);
  put(g, lathe([[0, -0.72], [0.34, -0.72], [0.3, -0.5], [0.34, -0.3], [0.5, 0.0], [0.52, 0.06], [0.4, 0.06], [0, -0.05]]), w, [0, -0.02, 0.18]);
  const s = put(g, tor(0.42, 0.09), M('#8FD3F4', 0.35), [0, 0.06, 0.18], X90);
  s.scale.set(1, 1.1, 0.6);
  put(g, sph(0.07), M('#F6C945', 0.3), [0.3, 0.42, -0.1]);
  return g;
};
const faceBall = (c: string, r: number, mood: 'angry' | 'sad') => {
  const g = g0();
  put(g, sph(r), M(c, 0.45));
  const k = F('#241B3A');
  for (const s of [-1, 1]) {
    put(g, sph(r * 0.12), k, [0.34 * r * s, 0.12 * r, 0.9 * r], [0, 0, 0], false);
    put(g, caps(r * 0.055, r * 0.3), k, [0.36 * r * s, 0.42 * r, 0.86 * r], [0, 0, Math.PI / 2 + (mood === 'angry' ? 0.45 : -0.4) * s], false);
  }
  put(g, tor(r * 0.24, r * 0.055, Math.PI), k, [0, -0.5 * r, 0.82 * r], [0.3, 0, 0], false);
  return g;
};
export const bully3 = () => {
  const g = g0();
  const a = faceBall('#E5604B', 0.44, 'angry'), b = faceBall('#E58A2E', 0.38, 'angry'), c = faceBall('#7CB8F0', 0.32, 'sad');
  a.position.set(-0.5, 0.3, -0.1);
  b.position.set(0.44, 0.42, -0.16);
  c.position.set(0.04, -0.42, 0.24);
  a.rotation.set(0.25, 0.35, 0);
  b.rotation.set(0.25, -0.3, 0);
  g.add(a, b, c);
  return g;
};
export const bucket3 = () => {
  const g = g0();
  put(g, lathe([[0, -0.6], [0.46, -0.6], [0.66, 0.46], [0.7, 0.5], [0.6, 0.5], [0.42, -0.52], [0, -0.52]]), M('#4E8FD8', 0.4));
  put(g, cyl(0.56, 0.52, 0.05), M('#A6C95A', 0.5), [0, 0.3, 0]);
  put(g, tube([[-0.66, 0.42, 0], [-0.5, 0.86, 0.1], [0, 1.04, 0.14], [0.5, 0.86, 0.1], [0.66, 0.42, 0]], 0.04), M('#D7D9E4', 0.3, {metalness: 0.5}));
  g.rotation.x = 0.32;
  const o = g0();
  o.add(g);
  return o;
};
export const tissue3 = () => {
  const g = g0();
  const n = 26;
  const geo = new THREE.PlaneGeometry(1.5, 1.35, n, n);
  const p = geo.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i);
    p.setZ(i, 0.09 * Math.sin(x * 5 + y * 2.2) + 0.05 * Math.sin(y * 6 - x * 3));
    p.setXY(i, x + 0.06 * Math.sin(y * 5), y + 0.06 * Math.sin(x * 6));
  }
  geo.computeVertexNormals();
  put(g, geo, new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.9, side: THREE.DoubleSide}));
  ([[0.02, 0.06, 0.24], [0.2, 0.0, 0.2], [-0.12, -0.1, 0.17], [0.42, -0.26, 0.11], [-0.36, -0.2, 0.08], [0.2, 0.4, 0.08], [-0.3, 0.24, 0.06]] as const).forEach(([x, y, r]) => {
    const s = put(g, sph(r), M('#C81F3A', 0.7), [x, y, 0.09], [0, 0, 0], false);
    s.scale.z = 0.3;
  });
  g.rotation.z = 0.12;
  const o = g0();
  o.add(g);
  return o;
};

/* ---------- pertuturan ---------- */
/** Gelembung pertuturan 3D dengan teks. `tail` = arah ekor. */
export const say3 = (s: string, o: {tail?: 'left' | 'right'; em?: number; bg?: string; fg?: string; w?: number} = {}) => {
  const {tail = 'left', em = 0.56, bg = '#ffffff', fg = '#1E1A4A', w} = o;
  const g = g0();
  const t = text3(s, em, fg, {flat: true, depth: 0.03, lineH: 1.16, maxW: w});
  const box = new THREE.Box3().setFromObject(t);
  const W = box.max.x - box.min.x + em * 1.5, H = Math.max(em * 1.9, box.max.y - box.min.y + em * 1.15);
  put(g, rbox(W, H, 0.24, Math.min(0.42, H * 0.36)), M(bg, 0.55));
  const k = tail === 'left' ? -1 : 1;
  put(g, extrude([[0, 0.2], [0.55 * -k, 0.2], [0.12 * k, -0.5]], 0.12, 0.05), M(bg, 0.55), [k * W * 0.26, -H / 2 + 0.02, 0]);
  t.position.z = 0.14;
  g.add(t);
  return g;
};
export {cigarette, heart, catmull};

/* ---------- mata ---------- */
/** Cermin mata bulat; lebar ~2.4, asalan = jambatan hidung. */
export const glasses3 = (c = '#D9436F') => {
  const g = g0();
  const m = M(c, 0.35);
  for (const s of [-1, 1]) {
    put(g, tor(0.5, 0.075), m, [s * 0.66, 0, 0]);
    put(g, new THREE.CircleGeometry(0.48, 40), new THREE.MeshStandardMaterial({color: '#D8F0FF', roughness: 0.05, transparent: true, opacity: 0.36, depthWrite: false}), [s * 0.66, 0, 0], [0, 0, 0], false);
    put(g, tube([[s * 1.13, 0.12, 0], [s * 1.24, 0.14, -0.12], [s * 1.24, 0.12, -0.9], [s * 1.2, -0.16, -1.35]], 0.05), m);
  }
  put(g, tube([[-0.19, 0.12, 0], [0, 0.22, 0.04], [0.19, 0.12, 0]], 0.06, 20), m);
  return g;
};
/** Carta mata "E" untuk ujian penglihatan. */
export const eyeChart3 = (w = 2.5, h = 3.5) => {
  const g = g0();
  put(g, rbox(w + 0.24, h + 0.24, 0.16, 0.16), M('#2B2470', 0.6), [0, 0, -0.05]);
  put(g, rbox(w, h, 0.16, 0.1), M('#ffffff', 0.7));
  const rows: [string, number][] = [['E', 1.0], ['F P', 0.62], ['T O Z', 0.46], ['L P E D', 0.35], ['P E C F D', 0.26]];
  let y = h / 2 - 0.62;
  rows.forEach(([t, em], i) => {
    const x = text3(t, em, '#1E1A4A', {flat: true, depth: 0.02});
    x.position.set(0, y, 0.1);
    g.add(x);
    y -= 0.42 * em + 0.42 * (rows[i + 1]?.[1] ?? 0) + 0.2;
  });
  return g;
};
