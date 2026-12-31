// Tempat cerita dalam 3D: ruang tamu, dapur, bilik tidur, padang, jalan kampung, pagar sekolah + daftar semua set.
import * as THREE from 'three';
import {mix, smooth, sweep, V3} from './geo';
import {clock3, cyl, extrude, eyeChart3, F, glasses3, M, moon3, setClock, sph, star3, tor, uniform3} from './props3';
import {ball, glow, klinik, plant, put, rbox, room, Set3D, softDisc, studio, windowGroup} from './sets';
import {text3} from './text3';
import {toGeo} from './three-util';

type P3 = [number, number, number];
const rnd = (n: number) => {
  const s = Math.sin(n * 91.7 + 13.1) * 9871.3;
  return s - Math.floor(s);
};

/* ---------- luar rumah: langit, bukit, pokok ---------- */
const sky = (stops: [number, string][], z = -17): THREE.Mesh => {
  const N = 48, W = 80, H = 40, y0 = -6;
  const cs = stops.map(([t, c]) => [t, new THREE.Color(c)] as const);
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  for (let j = 0; j <= N; j++) {
    const y = y0 + (j / N) * H;
    let c = cs[0][1];
    for (let i = 1; i < cs.length; i++) if (y >= cs[i - 1][0]) c = cs[i - 1][1].clone().lerp(cs[i][1], Math.min(1, (y - cs[i - 1][0]) / (cs[i][0] - cs[i - 1][0])));
    for (const x of [-W / 2, W / 2]) pos.push(x, y, z), col.push(c.r, c.g, c.b);
    if (j) idx.push(j * 2 - 2, j * 2 - 1, j * 2, j * 2 - 1, j * 2 + 1, j * 2);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({vertexColors: true}));
};
/** Tanah rata di depan yang naik menjadi bukit di belakang; warna dekat -> jauh. */
export const hillY = (z: number, h: number) => h * smooth(-1.5, -13, z);
const terrain = (near: string, far: string, h: number, wave = 0.5): THREE.Mesh => {
  const NX = 60, NZ = 44, z0 = 9, z1 = -16;
  const [a, b] = [new THREE.Color(near), new THREE.Color(far)];
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  for (let j = 0; j <= NZ; j++)
    for (let i = 0; i <= NX; i++) {
      const x = (i / NX - 0.5) * 60, z = mix(z0, z1, j / NZ);
      const k = smooth(-2, -12, z);
      pos.push(x, hillY(z, h) + k * wave * (Math.sin(x * 0.42 + 1) + 0.6 * Math.sin(x * 0.9 + 2.3)), z);
      const c = a.clone().lerp(b, smooth(3, -13, z));
      const n = 0.97 + 0.05 * rnd(i * 57 + j * 131);
      col.push(c.r * n, c.g * n, c.b * n);
      if (i && j) {
        const p = j * (NX + 1) + i;
        idx.push(p - NX - 2, p - NX - 1, p - 1, p - NX - 1, p, p - 1);
      }
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({vertexColors: true, side: THREE.DoubleSide}));
  m.receiveShadow = true;
  return m;
};
/** Jalan yang mengecil ke arah belakang. */
const path = (color: string, h: number, w: (z: number) => number, x: (z: number) => number, line?: string): THREE.Group => {
  const g = new THREE.Group();
  const strip = (hw: (z: number) => number, off: number, c: string) => {
    const N = 50, pos: number[] = [], idx: number[] = [];
    for (let j = 0; j <= N; j++) {
      const z = mix(9, -15.5, j / N);
      const k = smooth(-2, -12, z);
      for (const s of [-1, 1]) {
        const xx = x(z) + s * hw(z);
        pos.push(xx, hillY(z, h) + k * 0.5 * (Math.sin(x(z) * 0.42 + 1) + 0.6 * Math.sin(x(z) * 0.9 + 2.3)) + off + k * 0.22, z);
      }
      if (j) idx.push(j * 2 - 2, j * 2 - 1, j * 2, j * 2 - 1, j * 2 + 1, j * 2);
    }
    const q = new THREE.BufferGeometry();
    q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    q.setIndex(idx);
    q.computeVertexNormals();
    const m = new THREE.Mesh(q, new THREE.MeshLambertMaterial({color: c, side: THREE.DoubleSide}));
    m.receiveShadow = true;
    g.add(m);
  };
  strip(w, 0.02, color);
  if (line) strip((z) => w(z) * 0.035, 0.05, line);
  return g;
};
const cloud = (s: number, c = '#ffffff', e = '#c9d8ff'): THREE.Group => {
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({color: c, roughness: 1, emissive: e, emissiveIntensity: 0.45});
  ([[-1.2, 0, 0.62], [-0.4, 0.34, 0.86], [0.5, 0.2, 0.74], [1.25, -0.04, 0.52], [0.1, -0.12, 0.7]] as const).forEach(([x, y, r]) => put(g, ball(r), m, [x, y, 0], [0, 0, 0], false));
  g.scale.set(s, s * 0.82, s * 0.7);
  return g;
};
const tree = (s: number, leaf = '#4FAE5E', trunk = '#8A5F43'): THREE.Group => {
  const g = new THREE.Group();
  put(g, cyl(0.2, 0.3, 2.2, 16), M(trunk, 0.85), [0, 1.1, 0]);
  const l2 = `#${new THREE.Color(leaf).offsetHSL(0.02, 0, 0.07).getHexString()}`;
  ([[0, 3.0, 0, 1.25, 0], [-0.8, 2.6, 0.25, 0.85, 0], [0.85, 2.7, 0.15, 0.9, 0], [0.15, 3.9, 0.1, 0.9, 1], [-0.45, 3.4, 0.6, 0.72, 1], [0.6, 3.3, 0.65, 0.62, 1]] as const).forEach(([x, y, z, r, k]) => put(g, ball(r), M(k ? l2 : leaf, 0.85), [x, y, z]));
  g.scale.setScalar(s);
  return g;
};
const palm = (h: number, lean: number, leaf = '#3F9B63', trunk = '#8E6B4E'): THREE.Group => {
  const g = new THREE.Group();
  const pts: V3[] = [];
  for (let i = 0; i <= 14; i++) {
    const t = i / 14;
    pts.push([lean * t * t, h * t, 0]);
  }
  put(g, toGeo(sweep(pts, {segs: 14, size: (t) => [mix(0.3, 0.17, t), mix(0.3, 0.17, t)]})), M(trunk, 0.9));
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + 0.3, l = 2.5 + 0.4 * rnd(i);
    const q: V3[] = [];
    for (let j = 0; j <= 12; j++) {
      const t = j / 12;
      q.push([lean + Math.cos(a) * l * t, h + 0.75 * Math.sin(t * 2.0) - 1.75 * t * t, Math.sin(a) * l * t]);
    }
    put(g, toGeo(sweep(q, {segs: 8, up: [0, 1, 0], size: (t) => [0.5 * Math.sin(Math.PI * Math.min(1, t * 0.94 + 0.06)) ** 0.7 + 0.02, 0.05]})), M(leaf, 0.75));
  }
  for (let i = 0; i < 3; i++) put(g, sph(0.24), M('#9C7A3C', 0.8), [lean + Math.cos(i * 2.1) * 0.3, h - 0.2, Math.sin(i * 2.1) * 0.3]);
  return g;
};
const fence = (n: number, gap: number, c = '#F7EFE2', h = 1.7): THREE.Group => {
  const g = new THREE.Group();
  for (let i = 0; i < n; i++) put(g, rbox(0.26, h, 0.16, 0.07), M(c, 0.8), [i * gap, h / 2, 0]);
  for (const y of [0.45, 1.15]) put(g, rbox((n - 1) * gap + 0.4, 0.17, 0.1, 0.05), M(c, 0.8), [((n - 1) * gap) / 2, y * (h / 1.7), -0.08]);
  return g;
};
const bush = (s: number, c = '#4FA55A'): THREE.Group => {
  const g = new THREE.Group();
  ([[-0.6, 0.35, 0.55], [0, 0.55, 0.72], [0.65, 0.36, 0.56]] as const).forEach(([x, y, r]) => put(g, ball(r), M(c, 0.88), [x, y, 0]));
  g.scale.setScalar(s);
  return g;
};
const place = <T extends THREE.Object3D>(g: THREE.Object3D, o: T, p: P3, ry = 0): T => {
  o.position.set(...p);
  o.rotation.y = ry;
  g.add(o);
  return o;
};
const disc = (g: THREE.Object3D, c: string, r: number, a: number, p: P3) => place(g, softDisc(c, r, a), p);

const padang = (): Set3D => {
  const g = new THREE.Group();
  g.add(sky([[2, '#DDF4FF'], [9, '#9FDBFA'], [24, '#4FA8EE']]));
  g.add(terrain('#7CCB5E', '#A5DD7A', 4.6, 0.6));
  disc(g, '#FFF3B0', 5, 0.85, [6, 11.6, -16.5]);
  put(g, sph(1.15), glow('#FFF0A6'), [6, 11.6, -16.3], [0, 0, 0], false);
  ([[-6, 11.4, 1.2], [1.4, 12.8, 0.9], [11, 9.6, 1.1], [-13, 9.2, 1.0], [18, 12.4, 1.3], [26, 10.4, 1.0]] as const).forEach(([x, y, s]) => place(g, cloud(s), [x, y, -15.5]));
  ([[-9, -11, 1.35], [-5.2, -12.5, 1.05], [4.6, -12, 1.2], [9.5, -10.5, 1.5], [14.5, -12, 1.1], [19, -11, 1.4], [25, -12, 1.2], [-14, -11.5, 1.3]] as const).forEach(([x, z, s], i) => place(g, tree(s, i % 3 === 1 ? '#6DBB55' : '#4FAE5E'), [x, hillY(z, 4.6) - 0.1, z]));
  ([[-7, -6.5, 1.1], [7.2, -7, 1.2], [13, -6.4, 1.0], [20, -7, 1.2]] as const).forEach(([x, z, s]) => place(g, bush(s), [x, hillY(z, 4.6), z]));
  // rumput & bunga
  const fl = ['#ffffff', '#F6C945', '#F48FB1'];
  for (let i = 0; i < 60; i++) {
    const x = -14 + rnd(i) * 44, z = -4.5 + rnd(i + 70) * 7.5;
    if (Math.abs(z) < 0.9) continue;
    const y = hillY(z, 4.6);
    if (i % 3) for (const k of [-1, 0, 1]) put(g, new THREE.ConeGeometry(0.05, 0.42, 6), M('#5DB04B', 0.9), [x + k * 0.1, y + 0.2, z], [0, 0, -0.3 * k], false);
    else {
      put(g, cyl(0.02, 0.02, 0.35, 6), M('#5DB04B', 0.9), [x, y + 0.17, z], [0, 0, 0], false);
      put(g, sph(0.11), M(fl[i % 9 === 0 ? 1 : i % 2 ? 2 : 0], 0.7), [x, y + 0.4, z], [0, 0, 0], false);
    }
  }
  return {group: g, light: 'day', clear: '#9FDBFA'};
};

const kampungHouse = (): THREE.Group => {
  const g = new THREE.Group();
  const wood = M('#B07A4F', 0.85), dark = M('#7A5236', 0.85);
  for (const x of [-2.6, 0, 2.6]) for (const z of [-1.3, 1.3]) put(g, cyl(0.16, 0.18, 1.5, 14), M('#D9D3C6', 0.9), [x, 0.75, z]);
  put(g, rbox(6.4, 0.3, 3.6, 0.08), dark, [0, 1.5, 0]);
  put(g, rbox(6.0, 3.0, 3.2, 0.08), wood, [0, 3.1, 0]);
  for (let i = 0; i < 6; i++) put(g, rbox(6.04, 0.05, 3.24, 0.02), dark, [0, 1.95 + i * 0.46, 0], [0, 0, 0], false);
  put(g, extrude([[-3.9, 0], [3.9, 0], [2.3, 1.9], [-2.3, 1.9]], 4.4, 0.08), M('#B8483E', 0.75), [0, 4.6, 0]);
  put(g, rbox(1.2, 2.3, 0.14, 0.06), M('#2F8F8A', 0.7), [0.2, 2.8, 1.62]);
  for (const x of [-1.9, 2.1]) {
    put(g, rbox(1.2, 1.2, 0.12, 0.05), M('#FFE9B8', 0.5, {emissive: '#ffb84d', emissiveIntensity: 0.35}), [x, 3.3, 1.62]);
    for (const s of [-1, 1]) put(g, rbox(0.5, 1.3, 0.1, 0.05), M('#2F8F8A', 0.7), [x + 0.86 * s, 3.3, 1.7], [0, 0.35 * -s, 0]);
  }
  for (let i = 0; i < 4; i++) put(g, rbox(1.5, 0.2, 0.42, 0.05), dark, [0.2, 0.3 + i * 0.36, 3.1 - i * 0.4]);
  return g;
};
const jalan = (dusk: boolean): Set3D => {
  const g = new THREE.Group();
  const H = 4.2;
  g.add(dusk ? sky([[1, '#FFC27A'], [6, '#FF9566'], [11, '#C9629A'], [22, '#4A3490']]) : sky([[2, '#E3F6FF'], [9, '#A9DFFB'], [24, '#5AB0EE']]));
  g.add(terrain(dusk ? '#84BE92' : '#7CC568', dusk ? '#CFA08C' : '#A8DB86', H, 0.5));
  g.add(path(dusk ? '#B59A9C' : '#C9B79C', H, (z) => mix(0.55, 3.0, smooth(-13, 4, z)), (z) => 1.6 * smooth(-3, -13, z), dusk ? '#E8C9A0' : '#EFE3CB'));
  if (dusk) {
    disc(g, '#FFE0A0', 6.5, 0.9, [-3.2, 6.4, -16.4]);
    put(g, sph(1.5), glow('#FFE7A6'), [-3.2, 6.2, -16.2], [0, 0, 0], false);
  }
  ([[-6.5, 11.8, 1.1], [3.4, 13, 0.9], [8.5, 10.6, 1.2]] as const).forEach(([x, y, s]) => place(g, cloud(s, dusk ? '#F7B6B0' : '#ffffff', dusk ? '#c96a8a' : '#c9d8ff'), [x, y, -15.8]));
  const lf = dusk ? '#3C6A55' : '#3F9B63';
  place(g, palm(7.4, 0.9, lf), [-4.6, hillY(-6.5, H) - 0.2, -6.5]);
  place(g, palm(6.0, -0.8, lf), [-7.4, hillY(-9, H), -9]);
  place(g, palm(6.6, -1.1, lf), [6.9, hillY(-9.5, H), -9.5]);
  const h = kampungHouse();
  h.scale.setScalar(dusk ? 0.66 : 0.95);
  place(g, h, dusk ? [5.4, hillY(-10, H) - 0.1, -10] : [2.6, hillY(-7, H) - 0.2, -7], -0.18);
  const f = fence(7, 0.95, dusk ? '#C9B3A8' : '#F7EFE2');
  place(g, f, [-9.3, 0.25, -3.2], 0.05);
  ([[-3.6, -4.4, 0.8], [5.2, -3.6, 0.9], [-6.2, -4.6, 1.1]] as const).forEach(([x, z, s]) => place(g, bush(s, dusk ? '#4E7452' : '#4FA55A'), [x, hillY(z, H), z]));
  return {group: g, light: dusk ? 'dusk' : 'day', clear: dusk ? '#C9629A' : '#A9DFFB'};
};

const pagar = (): Set3D => {
  const g = new THREE.Group();
  const H = 1.6;
  g.add(sky([[2, '#FFF1D9'], [8, '#BFE6FB'], [22, '#62B4EE']]));
  g.add(terrain('#83C96A', '#A8DB86', H, 0.1));
  g.add(path('#D9CFC2', H, (z) => mix(2.3, 3.3, smooth(-12, 3, z)), () => 0));
  ([[-6, 12.6, 1.1], [4.4, 13.4, 0.9]] as const).forEach(([x, y, s]) => place(g, cloud(s), [x, y, -16]));
  // bangunan sekolah dua tingkat
  const b = new THREE.Group();
  put(b, rbox(15, 6.2, 3, 0.1), M('#FFF0CF', 0.85), [0, 3.1, 0]);
  put(b, rbox(3.6, 7.6, 3.4, 0.1), M('#FFE0A3', 0.85), [0, 3.8, 0.1]);
  put(b, extrude([[-2.2, 0], [2.2, 0], [0, 1.5]], 3.7, 0.06), M('#3E8FC9', 0.6), [0, 7.6, 0.1]);
  for (const s of [-1, 1]) put(b, rbox(5.9, 0.4, 3.4, 0.08), M('#3E8FC9', 0.6), [4.75 * s, 6.3, 0]);
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) for (const y of [1.7, 4.4]) {
    put(b, rbox(0.95, 1.2, 0.1, 0.05), M('#ffffff', 0.7), [(2.6 + i * 1.35) * s, y, 1.5]);
    put(b, rbox(0.76, 1.0, 0.1, 0.03), M('#7CC4F5', 0.15), [(2.6 + i * 1.35) * s, y, 1.54]);
  }
  for (const s of [-1, 1]) put(b, rbox(5.6, 0.16, 0.5, 0.05), M('#E4629F', 0.6), [4.7 * s, 3.1, 1.6]);
  put(b, rbox(1.7, 2.4, 0.12, 0.08), M('#8A5A3C', 0.6), [0, 1.2, 1.85]);
  const c = clock3('#E4629F');
  c.scale.setScalar(0.95);
  c.position.set(0, 5.7, 1.95);
  b.add(c);
  place(g, b, [0, hillY(-10, H) - 0.1, -10.5]);
  // pagar & gerbang
  for (const s of [-1, 1]) {
    put(g, rbox(1.0, 9.0, 1.0, 0.12), M('#FFF6E6', 0.8), [3.7 * s, 4.5, -4.2]);
    put(g, rbox(1.25, 0.4, 1.25, 0.1), M('#3E8FC9', 0.6), [3.7 * s, 9.0, -4.2]);
    put(g, rbox(6, 1.3, 0.5, 0.08), M('#FFF6E6', 0.85), [7.2 * s, 0.65, -4.3]);
    for (let i = 0; i < 8; i++) put(g, rbox(0.14, 2.4, 0.14, 0.05), M('#3E8FC9', 0.55), [(4.6 + i * 0.7) * s, 2.3, -4.3]);
    put(g, rbox(6, 0.16, 0.16, 0.05), M('#3E8FC9', 0.55), [7.2 * s, 3.3, -4.3]);
    // daun pagar terbuka ke dalam
    const d = new THREE.Group();
    for (let i = 0; i < 5; i++) put(d, rbox(0.13, 3.9, 0.13, 0.05), M('#3E8FC9', 0.55), [i * 0.5, 2.2, 0]);
    for (const y of [0.5, 2.2, 3.9]) put(d, rbox(2.2, 0.15, 0.15, 0.05), M('#3E8FC9', 0.55), [1.0, y, 0]);
    place(g, d, [3.1 * s, 0, -4.4], s > 0 ? Math.PI * 0.62 : Math.PI * 0.38);
  }
  put(g, rbox(8.8, 1.5, 0.5, 0.2), M('#3E8FC9', 0.55), [0, 9.95, -4.2]);
  put(g, rbox(8.4, 1.16, 0.1, 0.16), M('#2F78AE', 0.6), [0, 9.95, -3.96]);
  const t = text3('SEKOLAH', 1.4, '#ffffff', {depth: 0.12, bevel: 0.02});
  t.position.set(0, 9.95, -3.9);
  g.add(t);
  place(g, tree(1.15), [-6.8, 0, -6.2]);
  place(g, tree(1.0, '#6DBB55'), [6.9, 0, -6.4]);
  for (const s of [-1, 1]) place(g, bush(0.9), [5.3 * s, 0, -3.2]);
  return {group: g, light: 'day', clear: '#BFE6FB'};
};

/* ---------- dalam rumah ---------- */
const frame = (g: THREE.Object3D, w: number, h: number, p: P3, inner: string, f = '#B98663') => {
  put(g, rbox(w, h, 0.14, 0.06), M(f, 0.7), p);
  put(g, rbox(w - 0.24, h - 0.24, 0.08, 0.03), M(inner, 0.8), [p[0], p[1], p[2] + 0.06], [0, 0, 0], false);
};
const rug = (g: THREE.Object3D, c1: string, c2: string, p: P3, rx: number, rz: number) => {
  const a = put(g, cyl(1, 1, 0.05, 64), M(c1, 0.95), p, [0, 0, 0], false);
  a.scale.set(rx, 1, rz);
  const b = put(g, cyl(1, 1, 0.05, 64), M(c2, 0.95), [p[0], p[1] + 0.015, p[2]], [0, 0, 0], false);
  b.scale.set(rx * 0.8, 1, rz * 0.8);
};
export const SEAT = 2.0;
/** Sofa; permukaan duduk pada y = SEAT. */
export const sofa = (c: string, c2: string, w = 5.6): THREE.Group => {
  const g = new THREE.Group();
  put(g, rbox(w, 1.2, 2.5, 0.25), M(c, 0.9), [0, 0.95, 0]);
  for (const s of [-1, 1]) put(g, rbox((w - 1.0) / 2 - 0.04, 0.62, 2.2, 0.24), M(c2, 0.9), [(s * (w - 1.0)) / 4, SEAT - 0.31, 0.16]);
  for (const s of [-1, 1]) put(g, rbox((w - 1.0) / 2 - 0.04, 2.3, 0.8, 0.32), M(c2, 0.9), [(s * (w - 1.0)) / 4, 3.0, -0.95], [-0.1, 0, 0]);
  put(g, rbox(w - 0.2, 2.9, 0.6, 0.28), M(c, 0.9), [0, 2.5, -1.35], [-0.08, 0, 0]);
  for (const s of [-1, 1]) put(g, rbox(0.72, 2.2, 2.6, 0.32), M(c, 0.9), [(s * (w - 0.4)) / 2, 1.7, 0.02]);
  for (const s of [-1, 1]) for (const z of [-1, 1]) put(g, cyl(0.1, 0.07, 0.4, 12), M('#8A5A3C', 0.7), [s * (w / 2 - 0.5), 0.2, z * 0.95]);
  return g;
};
const lamp = (on: boolean): THREE.Group => {
  const g = new THREE.Group();
  put(g, cyl(0.55, 0.6, 0.14), M('#8A5A3C', 0.6), [0, 0.07, 0]);
  put(g, cyl(0.06, 0.06, 5.0, 14), M('#8A5A3C', 0.6), [0, 2.5, 0]);
  put(g, new THREE.CylinderGeometry(0.55, 0.92, 1.25, 36, 1, true), on ? new THREE.MeshBasicMaterial({color: '#FFDF9E', side: THREE.DoubleSide}) : new THREE.MeshStandardMaterial({color: '#FFF1D6', side: THREE.DoubleSide}), [0, 5.4, 0], [0, 0, 0], false);
  return g;
};
const ruang = (night: boolean): Set3D => {
  const g = night ? room('#4B4290', '#2C2466', '#6A4B56', '#5B4F9E') : room('#F6D9B8', '#FDF0DF', '#D3A06E');
  const w = night ? windowGroup(3.6, 4.0, ['#120B38', '#2E2370', '#4A3A96'], false, '#8C80CC') : windowGroup(3.6, 4.0);
  w.position.set(2.5, 7.9, -5.35);
  g.add(w);
  if (night) {
    place(g, moon3(0.5), [3.2, 8.9, -5.2]);
    for (let i = 0; i < 9; i++) put(g, sph(0.035 + 0.03 * rnd(i)), glow('#ffffff'), [0.95 + rnd(i + 9) * 3.1, 6.2 + rnd(i + 30) * 3.3, -5.25], [0, 0, 0], false);
  }
  for (const s of [-1, 1]) {
    const pts: V3[] = [];
    for (let i = 0; i <= 26; i++) pts.push([(i / 26 - 0.5) * 1.15, 0, 0.12 * Math.sin((i / 26) * Math.PI * 7)]);
    const cg = put(g, toGeo(sweep(pts, {segs: 8, up: [0, 1, 0], size: () => [0.04, 2.7]})), M(night ? '#7E4FA0' : '#E8806F', 0.9), [2.5 + 2.35 * s, 7.4, -5.1]);
    cg.castShadow = true;
  }
  put(g, cyl(0.07, 0.07, 6.4, 12), M('#8A5A3C', 0.6), [2.5, 10.2, -5.05], [0, 0, Math.PI / 2]);
  frame(g, 1.5, 1.9, [-3.1, 8.4, -5.4], night ? '#8FA6E0' : '#9AD0E8');
  frame(g, 1.15, 1.15, [-1.5, 8.9, -5.4], night ? '#C98BB0' : '#F3A6B8');
  frame(g, 1.15, 0.95, [-1.5, 7.55, -5.4], night ? '#8FC0A8' : '#A8D8A0');
  put(g, sph(0.3), M(night ? '#C9D4FF' : '#FFF3D0', 0.9), [-3.1, 8.6, -5.33]).scale.z = 0.2;
  const sf = sofa(night ? '#B5533F' : '#E08A4E', night ? '#C96A4E' : '#EFA868');
  place(g, sf, [-0.7, 0, -1.5]);
  const l = lamp(night);
  place(g, l, [-4.5, 0, -3.4]);
  if (night) {
    disc(g, '#FFC46B', 4.6, 0.55, [-4.5, 5.6, -3.9]);
    disc(g, '#FFD79A', 2.0, 0.55, [-4.5, 5.4, -2.7]);
  }
  const p = plant(1.7, night ? '#8E74E8' : '#E4629F');
  place(g, p, [4.6, 0, -3.3]);
  rug(g, night ? '#7E5AA8' : '#F3C9A8', night ? '#9474C0' : '#FBE3CC', [0, 0.03, 1.3], 4.4, 1.9);
  return {group: g, light: night ? 'night' : 'day', clear: night ? '#2C2466' : '#FDF0DF'};
};

/** Kedudukan label almari dapur (depan pintu almari). */
export const CUPBOARDS: P3[] = [[-3.95, 8.35, -3.55], [-2.15, 8.35, -3.55], [2.15, 8.35, -3.55], [3.95, 8.35, -3.55]];
const dapur = (): Set3D => {
  const g = room('#F8EACB', '#FFF8E8', '#C39468', '#8A5A3C');
  // jubin
  for (let j = 0; j < 4; j++) for (let i = 0; i < 16; i++) put(g, rbox(0.8, 0.62, 0.06, 0.05), M((i + j) % 2 ? '#BFE3DC' : '#E4F4EF', 0.35), [-6.4 + i * 0.86, 4.35 + j * 0.68, -5.4], [0, 0, 0], false);
  const w = windowGroup(2.1, 2.9, ['#FFD9A0', '#FFEBC8', '#BFE3A4'], false, '#8A5A3C');
  w.position.set(0, 7.9, -5.3);
  g.add(w);
  // kabinet bawah + permukaan
  put(g, rbox(13, 3.4, 1.7, 0.1), M('#4F9E94', 0.75), [0, 1.7, -4.4]);
  put(g, rbox(13.2, 0.26, 1.95, 0.08), M('#C08B5C', 0.6), [0, 3.5, -4.35]);
  for (let i = 0; i < 7; i++) {
    put(g, rbox(1.6, 2.7, 0.1, 0.08), M('#5DB0A5', 0.75), [-5.4 + i * 1.8, 1.7, -3.52]);
    put(g, sph(0.09), M('#F6C945', 0.35), [-4.85 + i * 1.8, 2.4, -3.42]);
  }
  // kabinet atas
  for (const [x] of CUPBOARDS) {
    put(g, rbox(1.74, 2.7, 1.3, 0.1), M('#4F9E94', 0.75), [x, 8.5, -4.6]);
    put(g, rbox(1.54, 2.46, 0.12, 0.09), M('#5DB0A5', 0.7), [x, 8.5, -3.9]);
    put(g, sph(0.09), M('#F6C945', 0.35), [x + (x < 0 ? 0.55 : -0.55), 7.55, -3.8]);
  }
  // barang di permukaan
  ([[-3.4, '#E4629F', 0.9], [-2.75, '#F6C945', 0.72], [3.1, '#6157C5', 0.85]] as const).forEach(([x, c, h]) => {
    put(g, cyl(0.28, 0.28, h), M(c, 0.4), [x, 3.63 + h / 2, -4.3]);
    put(g, cyl(0.3, 0.3, 0.14), M('#8A5A3C', 0.6), [x, 3.68 + h, -4.3]);
  });
  place(g, plant(0.75, '#D9723F'), [0.6, 3.62, -4.5]);
  return {group: g, light: 'morning', clear: '#FBF3E2'};
};
/** Meja masak di depan watak, permukaan pada y = 3.62; dapur gas di x = `sx`. */
export const COUNTER_Y = 3.62;
export const stoveCounter = (sx = 0): THREE.Group => {
  const g = new THREE.Group();
  put(g, rbox(9.4, 3.4, 1.7, 0.12), M('#4F9E94', 0.75), [0, 1.7, 0]);
  put(g, rbox(9.7, 0.26, 2.0, 0.09), M('#C98F5E', 0.55), [0, 3.5, 0]);
  for (let i = 0; i < 5; i++) put(g, rbox(1.66, 2.6, 0.1, 0.08), M('#5DB0A5', 0.75), [-3.7 + i * 1.85, 1.65, 0.88]);
  put(g, rbox(2.5, 0.16, 1.5, 0.08), M('#2A2838', 0.35), [sx, 3.7, 0]);
  put(g, tor(0.52, 0.05), M('#5A566E', 0.4), [sx, 3.8, 0], [Math.PI / 2, 0, 0]);
  const fl: THREE.Object3D[] = [];
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    fl.push(put(g, new THREE.ConeGeometry(0.075, 0.26, 10), F('#5FB4FF'), [sx + Math.cos(a) * 0.55, 3.88, Math.sin(a) * 0.55], [0, 0, 0], false));
  }
  g.userData.flames = fl;
  return g;
};

const bilik = (): Set3D => {
  const g = room('#FFE9CC', '#FFF7E8', '#DDB083');
  const w = windowGroup(3.2, 3.8, ['#8FCBF5', '#FFE9C2', '#FFD08A'], true);
  w.position.set(2.9, 7.4, -5.35);
  g.add(w);
  disc(g, '#FFE8A8', 3.6, 0.6, [2.9, 7.2, -5.0]);
  for (const s of [-1, 1]) {
    const pts: V3[] = [];
    for (let i = 0; i <= 26; i++) pts.push([(i / 26 - 0.5) * 1.0, 0, 0.12 * Math.sin((i / 26) * Math.PI * 7)]);
    put(g, toGeo(sweep(pts, {segs: 8, up: [0, 1, 0], size: () => [0.04, 2.45]})), M('#8FB8F0', 0.9), [2.9 + 2.1 * s, 7.1, -5.1]);
  }
  put(g, cyl(0.07, 0.07, 5.8, 12), M('#ffffff', 0.6), [2.9, 9.6, -5.05], [0, 0, Math.PI / 2]);
  // katil
  const wood = M('#C9915F', 0.7);
  put(g, rbox(6.0, 0.7, 3.2, 0.14), wood, [-3.0, 1.15, -3.4]);
  put(g, rbox(0.4, 4.2, 3.3, 0.18), wood, [-5.9, 2.4, -3.4]);
  put(g, rbox(0.36, 2.5, 3.3, 0.16), wood, [0.05, 1.5, -3.4]);
  put(g, rbox(5.7, 0.8, 3.0, 0.26), M('#ffffff', 0.9), [-3.0, 1.8, -3.4]);
  put(g, rbox(3.7, 0.86, 3.14, 0.28), M('#F08BB0', 0.9), [-1.95, 1.9, -3.38]);
  put(g, rbox(1.3, 0.62, 2.0, 0.28), M('#FFF6E4', 0.9), [-4.9, 2.45, -3.4]);
  // meja sisi + jam loceng
  put(g, rbox(1.5, 2.4, 1.4, 0.14), M('#ffffff', 0.75), [1.25, 1.2, -4.2]);
  put(g, rbox(1.2, 0.8, 0.1, 0.08), M('#E9E2FB', 0.75), [1.25, 1.6, -3.48]);
  put(g, sph(0.09), M('#F6C945', 0.4), [1.25, 1.6, -3.4]);
  // hiasan dinding
  const u = uniform3();
  u.scale.setScalar(1.25);
  place(g, u, [-1.15, 7.7, -5.2]);
  ([[-4.2, 8.8, 0.42, '#F6C945'], [-3.1, 9.4, 0.28, '#8E74E8'], [-2.2, 8.6, 0.33, '#2BB3A3']] as const).forEach(([x, y, r, c]) => place(g, star3(r, c), [x, y, -5.35]));
  rug(g, '#B7E0D4', '#DDF3EC', [0.6, 0.03, 0.9], 4.2, 1.9);
  return {group: g, light: 'morning', clear: '#FFF3DE'};
};

/* ---------- 31 Dis: bilik tidur malam, bilik darjah, bilik ujian mata ---------- */
const bilikMalam = (): Set3D => {
  const g = room('#4A5296', '#242A62', '#5B4C6E', '#6A74BE');
  const w = windowGroup(3.2, 3.8, ['#0E0B34', '#241F66', '#443A96'], false, '#8C96D6');
  w.position.set(2.7, 7.6, -5.35);
  g.add(w);
  place(g, moon3(0.52), [3.3, 8.5, -5.2]);
  for (let i = 0; i < 9; i++) put(g, sph(0.035 + 0.03 * rnd(i)), glow('#ffffff'), [1.3 + rnd(i + 9) * 2.7, 6.0 + rnd(i + 30) * 3.1, -5.25], [0, 0, 0], false);
  disc(g, '#B9C4FF', 3.4, 0.3, [2.9, 7.6, -5.0]);
  for (const s of [-1, 1]) {
    const pts: V3[] = [];
    for (let i = 0; i <= 26; i++) pts.push([(i / 26 - 0.5) * 1.0, 0, 0.12 * Math.sin((i / 26) * Math.PI * 7)]);
    put(g, toGeo(sweep(pts, {segs: 8, up: [0, 1, 0], size: () => [0.04, 2.5]})), M('#5E78C8', 0.9), [2.7 + 2.1 * s, 7.3, -5.1]);
  }
  put(g, cyl(0.07, 0.07, 5.8, 12), M('#C9D2FF', 0.6), [2.7, 9.8, -5.05], [0, 0, Math.PI / 2]);
  const u = uniform3();
  u.scale.setScalar(1.35);
  place(g, u, [-3.3, 7.5, -5.2]);
  ([[-1.5, 8.9, 0.36, '#F6C945'], [-0.7, 7.9, 0.24, '#8E74E8'], [-1.9, 7.5, 0.22, '#2BB3A3']] as const).forEach(([x, y, r, c]) => place(g, star3(r, c), [x, y, -5.35]));
  const l = lamp(true);
  l.scale.setScalar(0.92);
  place(g, l, [-5.0, 0, -3.6]);
  disc(g, '#FFC46B', 4.2, 0.6, [-5.0, 5.2, -4.0]);
  return {group: g, light: 'night', clear: '#242A62'};
};

/** Papan putih bilik darjah: tengah [x, y, z] permukaan dan saiznya. */
export const BOARD = {x: -0.35, y: 7.45, z: -5.18, w: 6.3, h: 3.6};
const kelas = (): Set3D => {
  const g = room('#FBE6BE', '#FFF6E0', '#C9966B', '#6FA8D8');
  put(g, rbox(40, 3.1, 0.12, 0.04), M('#8FC6EA', 0.85), [0, 1.7, -5.42], [0, 0, 0], false);
  put(g, rbox(40, 0.16, 0.2, 0.06), M('#ffffff', 0.7), [0, 3.3, -5.38], [0, 0, 0], false);
  const {x, y, w, h} = BOARD;
  put(g, rbox(w + 0.42, h + 0.42, 0.2, 0.12), M('#8E9DB8', 0.45, {metalness: 0.15}), [x, y, -5.36]);
  put(g, rbox(w, h, 0.12, 0.05), M('#FCFDFF', 0.4), [x, y, -5.26], [0, 0, 0], false);
  put(g, rbox(w * 0.7, 0.14, 0.46, 0.06), M('#8E9DB8', 0.45), [x, y - h / 2 - 0.24, -5.1]);
  (['#E5404B', '#2F62B8', '#1E1A4A'] as const).forEach((c, i) => put(g, cyl(0.06, 0.06, 0.5, 12), M(c, 0.5), [x - 1.2 + i * 0.7, y - h / 2 - 0.11, -5.0], [0, 0, Math.PI / 2]));
  const ck = setClock(clock3('#E4629F'), 8.2);
  ck.scale.setScalar(0.72);
  place(g, ck, [4.05, 9.3, -5.2]);
  // poster huruf dan nombor
  ([[4.05, 7.35, 'A', '#2BB3A3'], [-4.6, 8.6, '1', '#8E74E8'], [-4.6, 6.9, '2', '#F2A03D']] as const).forEach(([px, py, s, c], i) => {
    put(g, rbox(1.25, 1.45, 0.08, 0.08), M(c, 0.75), [px, py, -5.35], [0, 0, i % 2 ? 0.04 : -0.03], false);
    const t = text3(s, 1.1, '#ffffff', {flat: true, depth: 0.02});
    t.position.set(px, py, -5.28);
    g.add(t);
  });
  // rak buku
  put(g, rbox(3.0, 2.9, 1.1, 0.1), M('#C98F5E', 0.75), [4.9, 1.45, -4.5]);
  put(g, rbox(2.7, 1.15, 0.6, 0.05), M('#8A5F43', 0.85), [4.9, 0.85, -4.2]);
  put(g, rbox(2.7, 1.15, 0.6, 0.05), M('#8A5F43', 0.85), [4.9, 2.15, -4.2]);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 8; i++) put(g, rbox(0.24, 0.8 + 0.2 * rnd(i + r * 9), 0.5, 0.04), M(['#E4629F', '#6157C5', '#F6C945', '#2BB3A3', '#FF8A5C'][(i + r * 2) % 5], 0.75), [3.78 + i * 0.32, 0.78 + r * 1.3, -4.0]);
  place(g, plant(0.85, '#E4629F'), [5.2, 2.9, -4.5]);
  return {group: g, light: 'day', clear: '#FFF6E0'};
};
const matauji = (): Set3D => {
  const g = room('#A9D6DC', '#E3F5F4', '#C9A183', '#ffffff');
  put(g, rbox(40, 0.14, 0.12, 0.05), M('#6BB3BD', 0.7), [0, 3.4, -5.4], [0, 0, 0], false);
  disc(g, '#FFFFFF', 4.0, 0.85, [-1.7, 7.6, -5.4]);
  const c = eyeChart3(2.9, 4.0);
  place(g, c, [-1.7, 7.5, -5.25]);
  // rak cermin mata
  put(g, rbox(2.9, 5.0, 0.2, 0.14), M('#ffffff', 0.7), [3.0, 7.0, -5.36]);
  for (let i = 0; i < 4; i++) {
    put(g, rbox(2.6, 0.1, 0.62, 0.04), M('#D3A06E', 0.65), [3.0, 5.3 + i * 1.12, -5.05]);
    for (const s of [-1, 1]) {
      const q = glasses3(['#D9436F', '#2A2446', '#2F62B8', '#2BB3A3', '#F2A03D', '#7C5AC8', '#8A5A3C', '#3A3A44'][i * 2 + (s > 0 ? 1 : 0)]);
      q.scale.setScalar(0.4);
      place(g, q, [3.0 + 0.66 * s, 5.62 + i * 1.12, -4.85]);
    }
  }
  // meja alat
  put(g, rbox(3.2, 2.7, 1.5, 0.12), M('#ffffff', 0.7), [4.6, 1.35, -4.0]);
  put(g, rbox(3.4, 0.18, 1.7, 0.08), M('#C08B5C', 0.6), [4.6, 2.78, -4.0]);
  place(g, plant(1.3, '#2BB3A3'), [-4.7, 0, -3.6]);
  return {group: g, light: 'day', clear: '#E3F5F4'};
};

const MAKERS = {
  studio: () => studio(),
  studioTeal: () => studio(['#1F7F8C', '#1B6B7F', '#0F2A4E', '#4FC3B8'], ['#2BB3A3', '#F6C945', '#8E74E8']),
  studioPink: () => studio(['#A23A7E', '#8E2F78', '#33104E', '#EE7FB0'], ['#E4629F', '#8E74E8', '#F6C945']),
  studioBlue: () => studio(['#2F62B8', '#2A52A6', '#13205C', '#6FA8F2'], ['#4F8FE8', '#F6C945', '#E4629F']),
  studioWarm: () => studio(['#B5653A', '#A14E46', '#3A1748', '#F2A868'], ['#F2A03D', '#E4629F', '#8E74E8']),
  studioRed: () => ({...studio(['#A3263F', '#8C1D3C', '#34081F', '#F0506A'], ['#E5404B', '#FF8A5C', '#C2264A'], false), light: 'alert' as const}),
  klinik: () => klinik(),
  ruangMalam: () => ruang(true),
  ruangSiang: () => ruang(false),
  padang,
  jalanSiang: () => jalan(false),
  jalanSenja: () => jalan(true),
  dapur,
  bilik,
  bilikMalam,
  kelas,
  matauji,
  pagar,
};
export type SetName = keyof typeof MAKERS;
const cache = new Map<SetName, Set3D>();
export const getSet = (n: SetName): Set3D => {
  let s = cache.get(n);
  if (!s) cache.set(n, (s = MAKERS[n]()));
  return s;
};
