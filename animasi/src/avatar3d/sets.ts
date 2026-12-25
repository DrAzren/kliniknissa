// Set 3D (latar) dan prop asas. Bentuk bulat dan warna lembut, dalam keluarga palet "Violet Flat".
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import {C} from '../theme';
import type {Mood3DLight} from './lights';

export type Set3D = {group: THREE.Group; light: Mood3DLight; clear: string};

export const mat = (color: THREE.ColorRepresentation, roughness = 0.9, extra: THREE.MeshStandardMaterialParameters = {}) => new THREE.MeshStandardMaterial({color, roughness, ...extra});
export const glow = (color: THREE.ColorRepresentation) => new THREE.MeshBasicMaterial({color});
type P3 = [number, number, number];

export const put = (g: THREE.Object3D, geo: THREE.BufferGeometry, m: THREE.Material, at: P3 = [0, 0, 0], rot: P3 = [0, 0, 0], shadow = true) => {
  const o = new THREE.Mesh(geo, m);
  o.position.set(...at);
  o.rotation.set(...rot);
  o.castShadow = shadow;
  o.receiveShadow = true;
  g.add(o);
  return o;
};
export const rbox = (w: number, h: number, d: number, r = 0.12) => new RoundedBoxGeometry(w, h, d, 4, Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001));
export const cyl = (r0: number, r1: number, h: number, n = 40) => new THREE.CylinderGeometry(r0, r1, h, n);
export const ball = (r: number) => new THREE.SphereGeometry(r, 32, 20);

/** Lantai yang melengkung naik menjadi dinding (cyclorama); gradien dan cahaya bulat disimpan pada warna bucu. */
const cyclorama = (floor: string, low: string, high: string, halo: string, haloY = 7.4, haloR = 6.2, zBack = -7, R = 3.5): THREE.Mesh => {
  const prof: [number, number][] = [[9, 0], [4, 0], [1, 0], [-1.5, 0], [zBack + R, 0]];
  for (let i = 1; i <= 12; i++) {
    const a = (i / 12) * (Math.PI / 2);
    prof.push([zBack + R - Math.sin(a) * R, R - Math.cos(a) * R]);
  }
  for (let i = 1; i <= 26; i++) prof.push([zBack, R + i * 0.75]);
  const NX = 44;
  const pos: number[] = [], col: number[] = [], idx: number[] = [];
  const [f, l, h, g0] = [floor, low, high, halo].map((c) => new THREE.Color(c));
  prof.forEach(([z, y]) => {
    for (let i = 0; i <= NX; i++) {
      const x = (i / NX - 0.5) * 44;
      const c = f.clone().lerp(l, Math.max(0, Math.min(1, (3 - z) / 10))).lerp(h, Math.max(0, Math.min(1, y / 17)));
      c.lerp(g0, 0.62 * Math.exp(-(x * x + (y - haloY) ** 2) / (haloR * haloR)) * (z < zBack + R ? 1 : 0.3));
      pos.push(x, y, z);
      col.push(c.r, c.g, c.b);
    }
  });
  const w = NX + 1;
  for (let j = 0; j < prof.length - 1; j++)
    for (let i = 0; i < NX; i++) {
      const a = j * w + i;
      idx.push(a, a + 1, a + w, a + 1, a + w + 1, a + w);
    }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  // cahaya rata: warna sudah lengkap pada bucu, jadi tiada garisan sudut pencahayaan
  return new THREE.Mesh(g, new THREE.MeshBasicMaterial({vertexColors: true}));
};

export const softDisc = (color: string, r: number, a: number): THREE.Mesh => {
  const n = 64;
  const c = document.createElement('canvas');
  c.width = c.height = n * 2;
  const x = c.getContext('2d')!;
  const g = x.createRadialGradient(n, n, 0, n, n, n);
  g.addColorStop(0, color);
  g.addColorStop(1, color + '00');
  x.fillStyle = g;
  x.fillRect(0, 0, n * 2, n * 2);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(new THREE.PlaneGeometry(r * 2, r * 2), new THREE.MeshBasicMaterial({map: t, transparent: true, opacity: a, depthWrite: false}));
};

export const plant = (s = 1, pot = '#F3EDE6', leaf = '#3E9B73'): THREE.Group => {
  const g = new THREE.Group();
  put(g, cyl(0.42, 0.32, 0.75), mat(pot), [0, 0.38, 0]);
  put(g, cyl(0.38, 0.38, 0.05), mat('#5a4037'), [0, 0.75, 0]);
  const lg = ball(1);
  const lm = mat(leaf, 0.7);
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2 + (i % 2) * 0.2;
    const tilt = i % 3 === 0 ? 0.35 : 0.75;
    const L = put(g, lg, lm, [Math.cos(a) * 0.42 * tilt * 1.4, 1.35 + (1 - tilt) * 0.75, Math.sin(a) * 0.42 * tilt * 1.4]);
    L.scale.set(0.17, 0.62, 0.07);
    L.rotation.set(Math.sin(a) * tilt, -a + Math.PI / 2, -Math.cos(a) * tilt, 'YXZ');
    L.rotation.set(Math.sin(a) * tilt, 0, -Math.cos(a) * tilt);
  }
  g.scale.setScalar(s);
  return g;
};

/** Studio: [lantai, bawah, atas, cahaya] dan warna bebola. */
export const studio = (c: [string, string, string, string] = ['#4A2FA6', '#42289A', '#1B0F4E', '#8A63E0'], balls: [string, string, string] = ['#8E74E8', '#E4629F', '#F6C945'], stars = true): Set3D => {
  const g = new THREE.Group();
  g.add(cyclorama(...c));
  // titik cahaya dan bebola lembut
  const rnd = (n: number) => {
    const s = Math.sin(n * 91.7) * 9871.3;
    return s - Math.floor(s);
  };
  const star = new THREE.SphereGeometry(1, 10, 8);
  for (let i = 0; i < (stars ? 46 : 0); i++) {
    const o = new THREE.Mesh(star, glow(i % 7 === 0 ? '#F6C945' : '#EDE6FF'));
    o.position.set((rnd(i) - 0.5) * 13, 5 + rnd(i + 50) * 11, -5.6 - rnd(i + 90) * 0.8);
    o.scale.setScalar(0.02 + rnd(i + 130) * 0.035);
    g.add(o);
  }
  const bm = balls.map((b) => mat(b, 0.5));
  ([[-4.6, 1.0, -4.2, 1.0, 0], [4.9, 0.7, -4.6, 0.7, 1], [3.9, 0.36, -3.1, 0.36, 2]] as const).forEach(([x, y, z, r, k]) => put(g, ball(r), bm[k], [x, y, z]));
  return {group: g, light: 'studio', clear: c[2]};
};

export const windowGroup = (w: number, h: number, tone: [string, string, string] = ['#8FC7F2', '#DDF1FB', '#BFE3C4'], clouds = true, frame = '#ffffff'): THREE.Group => {
  const g = new THREE.Group();
  const cv = document.createElement('canvas');
  cv.width = 8;
  cv.height = 128;
  const x = cv.getContext('2d')!;
  const gr = x.createLinearGradient(0, 0, 0, 128);
  gr.addColorStop(0, tone[0]);
  gr.addColorStop(0.7, tone[1]);
  gr.addColorStop(1, tone[2]);
  x.fillStyle = gr;
  x.fillRect(0, 0, 8, 128);
  const t = new THREE.CanvasTexture(cv);
  t.colorSpace = THREE.SRGBColorSpace;
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: t}));
  g.add(sky);
  const cloud = glow('#ffffff');
  if (clouds) ([[-0.7, 0.8, 0.34], [-0.35, 0.92, 0.42], [0.05, 0.8, 0.3], [0.7, 0.2, 0.22], [0.95, 0.26, 0.28]] as const).forEach(([cx, cy, r]) => {
    const m = new THREE.Mesh(new THREE.CircleGeometry(r, 24), cloud);
    m.position.set(cx, cy, 0.01);
    g.add(m);
  });
  const fm = mat(frame, 0.7);
  put(g, rbox(w + 0.4, 0.22, 0.24, 0.08), fm, [0, h / 2 + 0.05, 0.08]);
  put(g, rbox(w + 0.6, 0.24, 0.44, 0.08), fm, [0, -h / 2 - 0.05, 0.16]);
  for (const s of [-1, 0, 1]) put(g, rbox(s ? 0.22 : 0.12, h + 0.1, 0.2, 0.05), fm, [(s * w) / 2, 0, 0.08]);
  put(g, rbox(w, 0.12, 0.14, 0.05), fm, [0, 0.1, 0.08]);
  return g;
};

export const room = (wall: string, wallTop: string, floor: string, skirting = '#ffffff'): THREE.Group => {
  const g = new THREE.Group();
  const wg = new THREE.PlaneGeometry(40, 24, 1, 12);
  const col: number[] = [];
  const [a, b] = [new THREE.Color(wall), new THREE.Color(wallTop)];
  const p = wg.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const c = a.clone().lerp(b, (p.getY(i) + 12) / 24);
    col.push(c.r, c.g, c.b);
  }
  wg.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  put(g, wg, new THREE.MeshLambertMaterial({vertexColors: true}), [0, 12, -5.5], [0, 0, 0], false).receiveShadow = false;
  put(g, new THREE.PlaneGeometry(40, 22), new THREE.MeshLambertMaterial({color: floor}), [0, 0, 4], [-Math.PI / 2, 0, 0], false);
  put(g, new THREE.BoxGeometry(40, 0.5, 0.14), mat(skirting, 0.8), [0, 0.25, -5.4], [0, 0, 0], false);
  return g;
};

export const klinik = (): Set3D => {
  const g = room('#CDBFF0', '#E9E2FB', '#D9B99A');
  const w = windowGroup(3.4, 4.2);
  w.position.set(3.1, 7.75, -5.35);
  g.add(w);
  // papan tanda palang hijau generik
  put(g, rbox(2.1, 2.1, 0.16, 0.4), mat('#ffffff', 0.7), [-3.2, 8.7, -5.3]);
  put(g, rbox(0.46, 1.35, 0.14, 0.1), mat(C.green, 0.6), [-3.2, 8.7, -5.17]);
  put(g, rbox(1.35, 0.46, 0.14, 0.1), mat(C.green, 0.6), [-3.2, 8.7, -5.16]);
  // almari & rak
  const wood = mat('#B98663', 0.75);
  put(g, rbox(3.2, 3.6, 1.2, 0.14), mat('#ffffff', 0.75), [-3.9, 1.8, -4.6]);
  put(g, rbox(3.4, 0.2, 1.36, 0.08), wood, [-3.9, 3.68, -4.6]);
  for (const s of [-1, 1]) {
    put(g, rbox(1.42, 3.0, 0.1, 0.1), mat('#EDE8FA', 0.8), [-3.9 + s * 0.76, 1.8, -3.98]);
    put(g, cyl(0.06, 0.06, 0.5, 12), mat('#9C8EE1', 0.5), [-3.9 + s * 0.16, 1.9, -3.88]);
  }
  const p = plant(0.95);
  p.position.set(-4.7, 3.78, -4.6);
  g.add(p);
  ([['#E4629F', 1.0], ['#6157C5', 1.25], ['#F6C945', 0.9], ['#2BB3A3', 1.15]] as const).forEach(([c, h], i) => put(g, rbox(0.24, h, 0.8, 0.05), mat(c, 0.8), [-3.5 + i * 0.28, 3.78 + h / 2, -4.6], [0, 0, i === 3 ? -0.12 : 0]));
  // katil pemeriksaan
  put(g, rbox(4.6, 0.5, 2.0, 0.2), mat('#7C6BD0', 0.85), [4.2, 2.6, -3.9]);
  put(g, rbox(1.2, 0.36, 1.6, 0.18), mat('#ffffff', 0.9), [2.6, 3.0, -3.9]);
  put(g, rbox(4.3, 0.3, 1.7, 0.1), mat('#EDE8FA', 0.9), [4.2, 2.24, -3.9]);
  for (const x of [2.4, 6.0]) put(g, rbox(0.24, 2.2, 1.5, 0.1), mat('#cfc8e6', 0.6), [x, 1.1, -3.9]);
  const q = plant(1.5, '#E4629F');
  q.position.set(6.4, 0, -2.8);
  g.add(q);
  return {group: g, light: 'day', clear: '#CDBFF0'};
};
