// Prop 3D tambahan (batch 31 Dis: PMOS, kerap marah, rabun jauh). Gaya sama dengan props3: tebal, bulat, warna palet.
// Setiap fungsi membina satu prop berpusat di asalan, kira-kira 1.6–2.2 unit lebar, kecuali perabot (asalan di lantai).
import * as THREE from 'three';
import {buildShoe, frontOf} from './body';
import {cone, ell, smin, surfaceNets, sweep, V3} from './geo';
import {caps, check3, cyl, extrude, F, heart, lathe, M, sph, tor, tube} from './props3';
import {faceSDF, HEADS} from './head';
import {put, rbox} from './sets';
import {text3} from './text3';
import {toGeo} from './three-util';

type P3 = [number, number, number];
const g0 = () => new THREE.Group();
const X90: P3 = [Math.PI / 2, 0, 0];
const NAVY = '#1E1A4A';
const rnd = (n: number) => {
  const s = Math.sin(n * 113.3 + 41.9) * 43758.5453;
  return s - Math.floor(s);
};
const wrap = (g: THREE.Object3D) => {
  const o = g0();
  o.add(g);
  return o;
};
/** Gambar 2D (kanvas) di atas satah; `lit` = tidak bercahaya sendiri. */
export const picture = (w: number, h: number, px: number, draw: (x: CanvasRenderingContext2D, W: number, H: number) => void): THREE.Mesh => {
  const c = document.createElement('canvas');
  c.width = px;
  c.height = Math.round((px * h) / w);
  draw(c.getContext('2d')!, c.width, c.height);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({map: t}));
};
const label = (s: string, em: number, c: string, at: P3, maxW?: number) => {
  const t = text3(s, em, c, {flat: true, depth: 0.02, maxW});
  t.position.set(...at);
  return t;
};

/* ---------- papan nama & tanda ---------- */
/** Papan nama dua muka. Putar `userData.board.rotation.x`: 0 = depan, π = belakang. */
export const flipSign = (front: string, back: string, cf = '#6F6A92', cb = '#E4629F', em = 1.35) => {
  const g = g0(), q = g0();
  const face = (s: string, c: string) => {
    const f = g0();
    put(f, rbox(4.7, 1.95, 0.22, 0.1), M(c, 0.5), [0, 0, 0.12]);
    put(f, rbox(4.4, 1.66, 0.04, 0.02), M('#ffffff', 0.6), [0, 0, 0.235], [0, 0, 0], false);
    f.add(label(s, em, c, [0, 0, 0.27], 4.0));
    return f;
  };
  const a = face(front, cf), b = face(back, cb);
  b.rotation.x = Math.PI;
  q.add(a, b);
  g.add(q);
  g.userData.board = q;
  return g;
};
export const stop3 = (word = 'BERHENTI') => {
  const g = g0();
  const oct = (r: number): [number, number][] => new Array(8).fill(0).map((_, i) => [Math.cos(Math.PI / 8 + (i * Math.PI) / 4) * r, Math.sin(Math.PI / 8 + (i * Math.PI) / 4) * r]);
  put(g, extrude(oct(1.25), 0.2, 0.06), M('#ffffff', 0.5));
  put(g, extrude(oct(1.13), 0.2, 0.04), M('#D7263D', 0.45), [0, 0, 0.06]);
  g.add(label(word, 0.5, '#ffffff', [0, 0, 0.23], 1.95));
  return g;
};
export const shield3 = (c = '#2BB3A3') => {
  const g = g0();
  const s = (k: number) => {
    const p = new THREE.Shape();
    p.moveTo(0, 0.95 * k);
    p.bezierCurveTo(0.3 * k, 0.76 * k, 0.58 * k, 0.7 * k, 0.84 * k, 0.7 * k);
    p.bezierCurveTo(0.88 * k, -0.12 * k, 0.6 * k, -0.68 * k, 0, -0.98 * k);
    p.bezierCurveTo(-0.6 * k, -0.68 * k, -0.88 * k, -0.12 * k, -0.84 * k, 0.7 * k);
    p.bezierCurveTo(-0.58 * k, 0.7 * k, -0.3 * k, 0.76 * k, 0, 0.95 * k);
    const e = new THREE.ExtrudeGeometry(p, {depth: 0.14, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 4, curveSegments: 20});
    e.translate(0, 0, -0.07);
    return e;
  };
  put(g, s(1), M('#ffffff', 0.5));
  put(g, s(0.84), M(c, 0.45), [0, 0, 0.07]);
  put(g, caps(0.075, 0.26), F('#ffffff'), [-0.2, -0.1, 0.22], [0, 0, Math.PI / 4], false);
  put(g, caps(0.075, 0.6), F('#ffffff'), [0.12, 0.02, 0.22], [0, 0, -Math.PI / 4.4], false);
  return g;
};
/** Letupan suara (menjerit). */
export const shout3 = (s: string, em = 0.6, bg = '#E5404B', fg = '#ffffff') => {
  const g = g0();
  const t = label(s, em, fg, [0, 0, 0.17]);
  const W = (t.userData.w as number) / 2 + em * 0.75, H = em * (0.8 + 0.55 * s.split('\n').length);
  const n = 15;
  const star = (k: number) => new Array(n * 2).fill(0).map((_, i) => {
    const a = (i / (n * 2)) * Math.PI * 2, r = i % 2 ? 0.98 : 1.32 + 0.16 * rnd(i);
    return [Math.cos(a) * W * r * k, Math.sin(a) * H * r * k] as [number, number];
  });
  put(g, extrude(star(1.07), 0.1, 0.04), M('#ffffff', 0.5), [0, 0, -0.05]);
  put(g, extrude(star(1), 0.16, 0.04), M(bg, 0.5));
  g.add(t);
  return g;
};

/* ---------- badan wanita & hormon ---------- */
/** Rahim dan dua ovari yang dipermudahkan; `cysts` = bintik folikel pada ovari. */
export const ovary3 = (cysts = false) => {
  const g = g0();
  const body = ell([0, 0.06, 0], [0.42, 0.5, 0.3], 2.1), top = ell([0, 0.3, 0], [0.54, 0.22, 0.26]), neck = cone([0, -0.3, 0], [0, -0.82, 0], 0.22, 0.17);
  const f = (x: number, y: number, z: number) => smin(smin(body(x, y, z), top(x, y, z), 0.2), neck(x, y, z), 0.16);
  put(g, toGeo(surfaceNets(f, [-0.8, -1.15, -0.5], [0.8, 0.75, 0.5], 0.045)), M('#F07C9B', 0.42));
  put(g, sph(0.1), M('#C9486F', 0.6), [0, -0.98, 0.04]);
  for (const s of [-1, 1]) {
    put(g, tube([[0.38 * s, 0.36, 0], [0.7 * s, 0.58, 0], [1.04 * s, 0.46, 0.02], [1.16 * s, 0.2, 0.06]], 0.085), M('#F07C9B', 0.42));
    const o = put(g, sph(0.27), M('#FFD9A8', 0.45), [1.04 * s, -0.08, 0.08]);
    o.scale.set(1.16, 0.88, 0.8);
    if (cysts) for (let i = 0; i < 8; i++) {
      const a = (i / 7) * Math.PI * 2, k = i === 7 ? 0 : 1;
      put(g, sph(0.066), M('#8FC4F5', 0.2), [1.04 * s + Math.cos(a) * 0.19 * k, -0.08 + Math.sin(a) * 0.14 * k, 0.27 + 0.03 * (1 - k)], [0, 0, 0], false);
    }
  }
  return g;
};
/** Tiga molekul bersambung: hormon. */
export const hormone3 = () => {
  const g = g0();
  const N: [number, number, number, number, string][] = [[-0.62, 0.3, 0, 0.36, '#E4629F'], [0.1, -0.12, 0.1, 0.3, '#F6C945'], [0.72, 0.34, -0.05, 0.26, '#2BB3A3'], [-0.28, -0.7, 0.02, 0.24, '#8E74E8'], [0.62, -0.62, 0.05, 0.2, '#FF8A5C']];
  for (const [a, b] of [[0, 1], [1, 2], [1, 3], [1, 4]]) {
    const p = new THREE.Vector3(...(N[a].slice(0, 3) as P3)), q = new THREE.Vector3(...(N[b].slice(0, 3) as P3));
    const o = put(g, cyl(0.075, 0.075, p.distanceTo(q), 14), M('#F4F1FB', 0.5), p.clone().add(q).multiplyScalar(0.5).toArray() as P3);
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize());
  }
  N.forEach(([x, y, z, r, c]) => put(g, sph(r), M(c, 0.32), [x, y, z]));
  return g;
};
export const flame3 = (c1 = '#FF7A3D', c2 = '#FFD75E') => {
  const g = g0();
  const s = (k: number, dy: number) => {
    const p = new THREE.Shape();
    p.moveTo(0, -0.72 * k + dy);
    p.bezierCurveTo(0.55 * k, -0.72 * k + dy, 0.74 * k, -0.25 * k + dy, 0.5 * k, 0.18 * k + dy);
    p.bezierCurveTo(0.42 * k, 0.03 * k + dy, 0.34 * k, 0 + dy, 0.27 * k, 0.04 * k + dy);
    p.bezierCurveTo(0.34 * k, 0.42 * k + dy, 0.12 * k, 0.72 * k + dy, -0.1 * k, 0.95 * k + dy);
    p.bezierCurveTo(-0.06 * k, 0.6 * k + dy, -0.24 * k, 0.44 * k + dy, -0.44 * k, 0.2 * k + dy);
    p.bezierCurveTo(-0.78 * k, -0.25 * k + dy, -0.52 * k, -0.72 * k + dy, 0, -0.72 * k + dy);
    const e = new THREE.ExtrudeGeometry(p, {depth: 0.16, bevelEnabled: true, bevelThickness: 0.07, bevelSize: 0.05, bevelSegments: 4, curveSegments: 16});
    e.translate(0, 0, -0.08);
    return e;
  };
  put(g, s(1, 0), M(c1, 0.4, {emissive: c1, emissiveIntensity: 0.25}));
  put(g, s(0.56, -0.24), M(c2, 0.4, {emissive: c2, emissiveIntensity: 0.3}), [0, 0, 0.1]);
  return g;
};
export const gear3 = (c = '#8E74E8', teeth = 9) => {
  const g = g0();
  const p = new THREE.Shape();
  const n = teeth * 4;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2, r = i % 4 < 2 ? 0.92 : 0.68;
    if (i) p.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    else p.moveTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  const h = new THREE.Path();
  h.absarc(0, 0, 0.3, 0, Math.PI * 2, true);
  p.holes.push(h);
  const e = new THREE.ExtrudeGeometry(p, {depth: 0.2, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.04, bevelSegments: 3, curveSegments: 24});
  e.translate(0, 0, -0.1);
  put(g, e, M(c, 0.42));
  return g;
};
/** Metabolisme: gear dan api tenaga. */
export const metab3 = () => {
  const g = g0();
  const a = gear3('#8E74E8', 9);
  a.scale.setScalar(0.92);
  const f = flame3();
  f.scale.setScalar(0.62);
  f.position.set(0, 0.02, 0.3);
  g.add(a, f);
  g.userData.gear = a;
  return g;
};

/* ---------- alat doktor ---------- */
/** Mesin ultrabunyi dengan imej kipas kelabu. */
export const usg3 = () => {
  const g = g0();
  put(g, rbox(2.5, 1.95, 0.24, 0.18), M('#F4F1FB', 0.5));
  const s = picture(2.16, 1.6, 432, (x, W, H) => {
    x.fillStyle = '#060913';
    x.fillRect(0, 0, W, H);
    x.save();
    x.beginPath();
    x.moveTo(W / 2 - 40, 16);
    x.arc(W / 2, -40, 330, Math.PI * 0.755, Math.PI * 0.245, true);
    x.lineTo(W / 2 + 40, 16);
    x.closePath();
    x.clip();
    const gr = x.createRadialGradient(W / 2, -40, 40, W / 2, -40, 340);
    gr.addColorStop(0, '#c9ced8');
    gr.addColorStop(0.4, '#7f8796');
    gr.addColorStop(1, '#3b4250');
    x.fillStyle = gr;
    x.fillRect(0, 0, W, H);
    for (let i = 0; i < 5200; i++) {
      x.fillStyle = `rgba(${rnd(i) > 0.5 ? '255,255,255' : '0,0,0'},${0.05 + 0.13 * rnd(i + 9)})`;
      x.fillRect(rnd(i * 3) * W, rnd(i * 7) * H, 6, 2);
    }
    ([[0.4, 0.42, 25], [0.53, 0.34, 20], [0.62, 0.5, 27], [0.47, 0.62, 23], [0.6, 0.7, 19], [0.36, 0.62, 17], [0.7, 0.62, 15]] as const).forEach(([u, v, r]) => {
      x.beginPath();
      x.ellipse(u * W, v * H, r * 1.12, r * 0.9, 0.3, 0, Math.PI * 2);
      x.fillStyle = '#0b0e18';
      x.fill();
      x.lineWidth = 4;
      x.strokeStyle = 'rgba(235,240,250,.62)';
      x.stroke();
    });
    x.restore();
    x.fillStyle = '#5FE0C4';
    for (let i = 0; i < 7; i++) x.fillRect(W - 16, 26 + i * 40, i % 2 ? 7 : 12, 3);
  });
  s.position.z = 0.13;
  g.add(s);
  put(g, cyl(0.12, 0.12, 0.4, 16), M('#CFC8EC', 0.5), [0, -1.12, 0]);
  put(g, rbox(1.5, 0.16, 0.8, 0.08), M('#CFC8EC', 0.5), [0, -1.34, 0.1]);
  // prob
  put(g, tube([[1.22, -0.7, 0.1], [1.6, -1.0, 0.1], [1.62, -0.35, 0.18], [1.52, 0.1, 0.24]], 0.045), M('#6157C5', 0.6));
  put(g, caps(0.15, 0.42), M('#ffffff', 0.4), [1.52, 0.38, 0.25], [0, 0, 0.12]);
  put(g, rbox(0.52, 0.2, 0.26, 0.1), M('#6157C5', 0.4), [1.48, 0.72, 0.25], [0, 0, 0.12]);
  return g;
};
export const bloodTube3 = () => {
  const g = g0();
  const gm = new THREE.MeshStandardMaterial({color: '#E4F5FF', roughness: 0.06, transparent: true, opacity: 0.4, depthWrite: false});
  put(g, lathe([[0, -0.86], [0.13, -0.82], [0.2, -0.7], [0.2, 0.1], [0, 0.1]]), M('#C81F3A', 0.25));
  put(g, lathe([[0, -0.93], [0.17, -0.88], [0.26, -0.72], [0.26, 0.62], [0.22, 0.62], [0.22, -0.7], [0, -0.88]]), gm, [0, 0, 0], [0, 0, 0], false);
  put(g, cyl(0.3, 0.3, 0.34), M('#7C5AC8', 0.45), [0, 0.74, 0]);
  put(g, rbox(0.3, 0.5, 0.02, 0.01), M('#ffffff', 0.7), [0, 0.18, 0.255], [0, 0, 0], false);
  g.rotation.z = -0.3;
  return wrap(g);
};
/** Titisan (darah atau ubat). */
export const drop3 = (c = '#E5404B', r = 0.5) => {
  const g = g0();
  // separuh bulatan di bawah, kemudian mengecil licin ke hujung
  const pr: [number, number][] = [];
  for (let i = 0; i <= 26; i++) {
    const t = i / 26, y = -0.9 + 2.0 * t;
    const w = y < -0.16 ? Math.sqrt(Math.max(0, 0.74 ** 2 - (y + 0.16) ** 2)) : 0.74 * Math.pow(Math.max(0, 1 - (y + 0.16) / 1.26), 1.0) * (1 + 0.28 * Math.sin(Math.PI * Math.min(1, (y + 0.16) / 1.26)) * (1 - (y + 0.16) / 1.26));
    pr.push([w * r, y * r]);
  }
  put(g, lathe(pr), M(c, 0.22));
  const h = put(g, sph(r * 0.12), F('#ffffff', 0.85), [-r * 0.32, -r * 0.18, r * 0.6], [0, 0, 0], false);
  h.scale.set(0.8, 1.7, 0.5);
  return g;
};
/** Alat tekanan darah dengan lengan (cuff). */
export const bp3 = () => {
  const g = g0();
  put(g, rbox(1.5, 1.4, 0.44, 0.2), M('#ffffff', 0.45), [-0.4, 0, 0]);
  put(g, rbox(1.16, 0.86, 0.06, 0.06), M('#CFEBDD', 0.35), [-0.4, 0.14, 0.22]);
  g.add(label('120', 0.44, NAVY, [-0.44, 0.32, 0.27]), label('80', 0.4, NAVY, [-0.38, -0.05, 0.27]));
  const h = heart('#E5404B', 0.1);
  h.scale.setScalar(0.15);
  h.position.set(-0.8, -0.06, 0.28);
  g.add(h);
  put(g, cyl(0.12, 0.12, 0.08), M('#2BB3A3', 0.4), [-0.4, -0.5, 0.24], X90);
  put(g, tube([[0.32, -0.3, 0.1], [0.55, -0.62, 0.2], [0.82, -0.6, 0.2], [0.92, -0.32, 0.1]], 0.05), M('#3A3560', 0.6));
  put(g, lathe([[0.34, -0.44], [0.48, -0.44], [0.5, 0], [0.48, 0.44], [0.34, 0.44], [0.33, 0], [0.34, -0.44]]), M('#4E74C8', 0.7), [0.94, 0.12, 0], [0.42, 0, -0.12]);
  return g;
};
/** Meter gula dengan jalur ujian. */
export const gluco3 = () => {
  const g = g0();
  put(g, rbox(0.3, 0.7, 0.06, 0.02), M('#ffffff', 0.6), [0, 0.98, 0]);
  put(g, rbox(1.15, 1.7, 0.34, 0.34), M('#4F8FE8', 0.4));
  put(g, rbox(0.86, 0.76, 0.05, 0.08), M('#E3F1E6', 0.35), [0, 0.32, 0.17]);
  g.add(label('5.4', 0.5, NAVY, [0, 0.38, 0.21], 0.7), label('mmol/L', 0.15, '#5A5688', [0, 0.06, 0.21]));
  put(g, cyl(0.17, 0.17, 0.08), M('#F6C945', 0.4), [0, -0.44, 0.17], X90);
  const d = drop3('#E5404B', 0.2);
  d.position.set(0, 1.36, 0.06);
  g.add(d);
  return g;
};
/** Ujian kehamilan. */
export const pregTest3 = () => {
  const g = g0();
  put(g, rbox(0.52, 2.1, 0.24, 0.2), M('#ffffff', 0.45));
  put(g, rbox(0.54, 0.62, 0.26, 0.2), M('#E4629F', 0.45), [0, -0.78, 0]);
  put(g, rbox(0.3, 0.72, 0.03, 0.08), M('#EEF3FF', 0.4), [0, 0.24, 0.12], [0, 0, 0], false);
  for (const y of [0.12, 0.38]) put(g, rbox(0.26, 0.07, 0.02, 0.01), F('#E4629F'), [0, y, 0.145], [0, 0, 0], false);
  g.rotation.z = -0.38;
  return wrap(g);
};
/** Kalendar 12 bulan; `marks` = bulan yang ada haid. `userData.marks` boleh dimunculkan satu demi satu. */
export const yearCard = (marks: number[], head = 'SETAHUN', w = 3.7, h = 3.5, hc = '#E4629F') => {
  const g = g0();
  put(g, rbox(w, h, 0.22, 0.2), M('#ffffff', 0.65));
  put(g, rbox(w, 0.62, 0.26, 0.18), M(hc, 0.55), [0, h / 2 - 0.31, 0.005]);
  g.add(label(head, 0.42, '#ffffff', [0, h / 2 - 0.32, 0.15], w - 0.5));
  for (const s of [-1, 1]) put(g, caps(0.07, 0.24), M('#C9C4E6', 0.35, {metalness: 0.4}), [s * w * 0.3, h / 2 + 0.07, 0]);
  const cw = (w - 0.4) / 4, ch = (h - 0.96) / 3;
  const M12 = ['JAN', 'FEB', 'MAC', 'APR', 'MEI', 'JUN', 'JUL', 'OGO', 'SEP', 'OKT', 'NOV', 'DIS'];
  const ds: THREE.Object3D[] = [];
  M12.forEach((m, i) => {
    const x = -w / 2 + 0.2 + cw * ((i % 4) + 0.5), y = h / 2 - 0.76 - ch * (Math.floor(i / 4) + 0.5);
    put(g, rbox(cw * 0.88, ch * 0.88, 0.04, 0.08), M('#EFEBFB', 0.7), [x, y, 0.115], [0, 0, 0], false);
    g.add(label(m, 0.19, '#6F6A92', [x, y + ch * 0.28, 0.145]));
    if (marks.includes(i)) {
      const d = drop3('#E5404B', 0.2);
      d.position.set(x, y - ch * 0.12, 0.24);
      ds.push(d);
      g.add(d);
    } else put(g, rbox(0.26, 0.055, 0.02, 0.01), F('#CFC8EC'), [x, y - ch * 0.12, 0.145], [0, 0, 0], false);
  });
  g.userData.marks = ds;
  return g;
};
/** Penimbang badan dengan jarum. */
export const scale3 = () => {
  const g = g0();
  put(g, rbox(2.0, 1.85, 0.3, 0.26), M('#F4F1FB', 0.5));
  put(g, rbox(1.8, 1.65, 0.06, 0.2), M('#8FD3F4', 0.5), [0, 0, 0.14]);
  const d = new THREE.Shape();
  d.absarc(0, 0, 0.62, 0, Math.PI, false);
  put(g, new THREE.ExtrudeGeometry(d, {depth: 0.05, bevelEnabled: false, curveSegments: 30}), M('#ffffff', 0.6), [0, 0.12, 0.17]);
  for (let i = 0; i <= 8; i++) {
    const a = (i / 8) * Math.PI;
    put(g, rbox(0.03, i % 4 ? 0.08 : 0.14, 0.02, 0.005), F(NAVY), [Math.cos(a) * 0.52, 0.12 + Math.sin(a) * 0.52, 0.23], [0, 0, a - Math.PI / 2], false);
  }
  const n = g0();
  put(n, rbox(0.05, 0.46, 0.03, 0.01), F('#E5404B'), [0, 0.22, 0], [0, 0, 0], false);
  put(n, sph(0.06), F('#E5404B'), [0, 0, 0], [0, 0, 0], false);
  n.position.set(0, 0.16, 0.25);
  g.add(n);
  g.userData.needle = n;
  for (const s of [-1, 1]) {
    const o = put(g, sph(0.3), M('#6FBEE6', 0.8), [0.45 * s, -0.4, 0.13], [0, 0, 0], false);
    o.scale.set(0.75, 1.15, 0.2);
  }
  return g;
};
/** Sepasang kasut sukan. */
export const shoes3 = (c = '#E4629F') => {
  const g = g0();
  const s = buildShoe(1);
  [0, 1].forEach((i) => {
    const q = g0();
    put(q, toGeo(s.upper), M(c, 0.55));
    put(q, toGeo(s.sole), M('#ffffff', 0.6));
    put(q, toGeo(s.lace), M('#ffffff', 0.6));
    q.scale.setScalar(1.05);
    q.rotation.set(0.12, 1.15, 0);
    q.position.set(i ? 0.24 : -0.36, i ? -0.5 : -0.12, i ? 0.35 : -0.35);
    g.add(q);
  });
  return g;
};
export const mirror3 = (c = '#8E74E8') => {
  const g = g0();
  const r = put(g, tor(0.62, 0.09), M(c, 0.4));
  r.scale.y = 1.18;
  const m = put(g, new THREE.CircleGeometry(0.6, 40), M('#CFE9F8', 0.1, {metalness: 0.2}));
  m.scale.y = 1.18;
  put(g, extrude([[-0.3, 0.3], [-0.14, 0.42], [0.3, -0.24], [0.14, -0.36]], 0.01, 0.005), F('#ffffff', 0.6), [0, 0, 0.02], [0, 0, 0], false);
  put(g, caps(0.095, 0.75), M(c, 0.4), [0, -1.3, 0]);
  return g;
};

/* ---------- dapur & rumah ---------- */
/** Gelas; `c` = warna isi (susu atau air). */
export const milk3 = (c = '#FFFDF6') => {
  const g = g0();
  const gm = new THREE.MeshStandardMaterial({color: '#E9F6FF', roughness: 0.06, transparent: true, opacity: 0.36, depthWrite: false});
  const m = put(g, lathe([[0, 0.08], [0.33, 0.08], [0.38, 0.78], [0, 0.78]]), M(c, 0.35));
  put(g, lathe([[0, 0], [0.36, 0], [0.45, 1.1], [0.41, 1.1], [0.34, 0.08], [0, 0.08]]), gm, [0, 0, 0], [0, 0, 0], false);
  put(g, tor(0.43, 0.024), F('#ffffff', 0.75), [0, 1.1, 0], X90, false);
  put(g, tor(0.36, 0.02), F('#ffffff', 0.45), [0, 0.02, 0], X90, false);
  g.userData.milk = m;
  return g;
};
/** Tumpahan di atas meja (y = 0) yang melebar dan menitis di tepi depan. `userData.set(0..1, bingkai)`. */
export const spill3 = (edge = 0.85, fall = 1.5) => {
  const g = g0();
  const m = M('#FFFEFA', 0.18);
  const pud = g0();
  ([[0, 0, 0.95, 0.5], [0.75, 0.18, 0.62, 0.42], [-0.62, 0.22, 0.55, 0.36], [0.28, 0.45, 0.7, 0.4], [1.3, 0.05, 0.3, 0.2]] as const).forEach(([x, z, rx, rz]) => {
    const o = put(pud, sph(1), m, [x, 0, z], [0, 0, 0], false);
    o.scale.set(rx, 0.05, rz);
  });
  g.add(pud);
  const ds = [-0.1, 0.38, 0.72].map((x, i) => {
    const q = g0();
    const a = put(q, caps(0.075 - 0.01 * i, 1), m, [0, -0.5, 0], [0, 0, 0], false);
    const b = put(q, sph(0.13), m, [0, -1, 0], [0, 0, 0], false);
    q.position.set(x, 0.02, edge);
    q.userData = {a, b};
    g.add(q);
    return q;
  });
  g.userData.set = (u: number, f: number) => {
    pud.scale.set(Math.max(0.01, u), Math.max(0.01, Math.min(1, u * 3)), Math.max(0.01, u));
    ds.forEach((q, i) => {
      const l = Math.max(0, Math.min(1, (u - 0.45 - i * 0.12) / 0.4)) * fall * (0.55 + 0.25 * i);
      q.visible = l > 0.03;
      const {a, b} = q.userData as {a: THREE.Mesh; b: THREE.Mesh};
      a.scale.y = Math.max(0.05, l / 1.15);
      a.position.y = -l / 2;
      b.position.y = -l - 0.03 + 0.04 * Math.sin(f * 0.4 + i);
    });
  };
  return g;
};
/** Kain lap; asalan di tangan (bahagian atas kain). */
export const cloth3 = (c = '#5CC4B8') => {
  const g = g0();
  const geo = new THREE.PlaneGeometry(1.25, 1.15, 24, 20);
  const p = geo.getAttribute('position');
  const col: number[] = [];
  const [a, b] = [new THREE.Color(c), new THREE.Color('#ffffff')];
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i) - 0.5, t = -y / 1.1;
    const k = 0.42 + 0.58 * Math.min(1, t * 1.7);
    p.setXYZ(i, x * k, y, 0.13 * Math.sin(x * 9) * (0.4 + t) - 0.05 * t);
    const s = Math.abs(((x / 1.25 + 0.5) * 5) % 1 - 0.5) < 0.14 ? b : a;
    col.push(s.r, s.g, s.b);
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  geo.computeVertexNormals();
  put(g, geo, new THREE.MeshStandardMaterial({vertexColors: true, roughness: 0.9, side: THREE.DoubleSide}));
  return g;
};
/** Meja makan; permukaan pada y = `top`. */
export const table3 = (w = 7, top = 2.95, d = 1.9, c = '#C98F5E') => {
  const g = g0();
  put(g, rbox(w, 0.28, d, 0.12), M(c, 0.6), [0, top - 0.14, 0]);
  put(g, rbox(w - 0.7, 0.4, d - 0.5, 0.06), M('#A8714A', 0.7), [0, top - 0.46, 0]);
  for (const x of [-1, 1]) for (const z of [-1, 1]) put(g, cyl(0.17, 0.12, top - 0.3, 18), M('#A8714A', 0.7), [x * (w / 2 - 0.45), (top - 0.3) / 2, z * (d / 2 - 0.3)]);
  return g;
};
export const pillow3 = (c = '#BFD0FF') => {
  const g = g0();
  const e = ell([0, 0, 0], [1.02, 0.7, 0.36], 3.4);
  put(g, toGeo(surfaceNets((x, y, z) => e(x, y, z) - 0.012 * Math.sin(x * 9 + y * 4), [-1.25, -0.95, -0.6], [1.25, 0.95, 0.6], 0.05)), M(c, 0.9));
  return g;
};
/** Katil depan (asalan di lantai, tengah katil): permukaan tilam pada y = 2.35. */
export const bedFront = (blanket = '#6F86D6') => {
  const g = g0();
  const wood = M('#A8734A', 0.7);
  put(g, rbox(8.2, 1.0, 2.7, 0.18), wood, [0, 1.0, 0]);
  put(g, rbox(0.42, 4.1, 2.8, 0.2), wood, [-4.0, 2.0, 0]);
  put(g, rbox(7.9, 0.95, 2.55, 0.32), M('#F3F0FA', 0.9), [0.1, 1.88, 0]);
  const pl = pillow3('#ffffff');
  pl.scale.set(1.15, 0.62, 2.5);
  pl.position.set(-2.55, 2.55, 0);
  g.add(pl);
  const body = ell([1.35, 2.62, 0], [2.75, 0.92, 1.12], 2.6), flat = ell([1.4, 2.25, 0.05], [2.75, 0.4, 1.36], 4);
  put(g, toGeo(surfaceNets((x, y, z) => smin(body(x, y, z), flat(x, y, z), 0.3) - 0.02 * Math.sin(x * 4.5 + z * 2), [-1.7, 1.6, -1.7], [4.5, 3.8, 1.8], 0.085)), M(blanket, 0.9));
  for (let i = 0; i < 5; i++) {
    const s = put(g, sph(0.13), M('#F6C945', 0.7), [-0.2 + i * 0.85, 2.5 + 0.35 * ((i * 7) % 3 - 1) * 0.6, 1.24], [0, 0, 0], false);
    s.scale.z = 0.3;
  }
  return g;
};
/** Televisyen di atas kabinet (asalan di lantai, skrin menghadap +z). */
export const tv3 = () => {
  const g = g0();
  put(g, rbox(4.4, 1.9, 1.2, 0.12), M('#B98663', 0.75), [0, 1.15, 0]);
  for (const s of [-1, 1]) put(g, rbox(2.0, 1.5, 0.08, 0.06), M('#D3A06E', 0.75), [1.05 * s, 1.15, 0.6]);
  for (const s of [-1, 1]) put(g, cyl(0.09, 0.07, 0.3, 12), M('#7A5236', 0.7), [1.8 * s, 0.12, 0.3]);
  put(g, rbox(1.3, 0.14, 0.6, 0.06), M('#26233A', 0.5), [0, 2.16, 0]);
  put(g, rbox(4.3, 2.7, 0.22, 0.12), M('#26233A', 0.4), [0, 3.62, 0]);
  const s = picture(4.02, 2.42, 640, (x, W, H) => {
    const gr = x.createLinearGradient(0, 0, 0, H);
    gr.addColorStop(0, '#4FC3F7');
    gr.addColorStop(1, '#B9F0FF');
    x.fillStyle = gr;
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#7ED957';
    x.beginPath();
    x.ellipse(W * 0.3, H * 1.1, W * 0.62, H * 0.42, 0, 0, 7);
    x.ellipse(W * 0.85, H * 1.16, W * 0.5, H * 0.4, 0, 0, 7);
    x.fill();
    x.fillStyle = '#FFD93D';
    x.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i / 10) * Math.PI * 2, r = i % 2 ? 78 : 132;
      x[i ? 'lineTo' : 'moveTo'](W * 0.5 + Math.cos(a) * r, H * 0.5 + Math.sin(a) * r);
    }
    x.closePath();
    x.lineJoin = 'round';
    x.lineWidth = 26;
    x.strokeStyle = '#FFD93D';
    x.stroke();
    x.fill();
    x.fillStyle = '#26233A';
    for (const s2 of [-1, 1]) {
      x.beginPath();
      x.ellipse(W * 0.5 + 30 * s2, H * 0.48, 11, 17, 0, 0, 7);
      x.fill();
    }
    x.lineWidth = 9;
    x.lineCap = 'round';
    x.strokeStyle = '#26233A';
    x.beginPath();
    x.arc(W * 0.5, H * 0.53, 30, 0.25, Math.PI - 0.25);
    x.stroke();
  });
  s.position.set(0, 3.62, 0.115);
  g.add(s);
  return g;
};

/* ---------- emosi ---------- */
export type Emo = 'happy' | 'sad' | 'angry' | 'fear';
export const emo3 = (mood: Emo, r = 0.72) => {
  const c = {happy: '#F6C945', sad: '#6FA8F2', angry: '#E5404B', fear: '#A98BEA'}[mood];
  const g = g0();
  put(g, sph(r), M(c, 0.42));
  const k = F('#241B3A');
  for (const s of [-1, 1]) {
    const e = put(g, sph(r * 0.13), k, [0.33 * r * s, 0.12 * r, 0.9 * r], [0, 0, 0], false);
    e.scale.set(1, mood === 'fear' ? 1.6 : 1.3, 0.5);
    if (mood !== 'happy') put(g, caps(r * 0.05, r * 0.28), k, [0.36 * r * s, (mood === 'fear' ? 0.5 : 0.42) * r, 0.85 * r], [0, 0, Math.PI / 2 + (mood === 'angry' ? 0.45 : -0.42) * s], false);
  }
  if (mood === 'fear') {
    const m = put(g, sph(r * 0.17), k, [0, -0.36 * r, 0.88 * r], [0, 0, 0], false);
    m.scale.set(1, 1.15, 0.4);
  } else {
    // garis mulut yang mengikut permukaan bebola
    const pts: P3[] = [];
    const [w, y0, h] = mood === 'happy' ? [0.36, -0.16, -0.3] : [0.27, -0.48, 0.2];
    for (let i = 0; i <= 12; i++) {
      const t = i / 6 - 1, x = w * t * r, y = (y0 + h * (1 - t * t)) * r;
      pts.push([x, y, Math.sqrt(Math.max(0, r * r - x * x - y * y)) + 0.005]);
    }
    put(g, tube(pts, r * 0.058, 30), k, [0, 0, 0], [0, 0, 0], false);
  }
  return g;
};

/** Tanda "jeda": dua bar dalam bulatan. */
export const pause3 = (c = '#F6C945') => {
  const g = g0();
  put(g, cyl(1.0, 1.0, 0.2, 56), M('#ffffff', 0.5), [0, 0, 0], X90);
  put(g, cyl(0.88, 0.88, 0.22, 56), M(c, 0.45), [0, 0, 0.03], X90);
  for (const s of [-1, 1]) put(g, rbox(0.26, 0.92, 0.16, 0.08), M(NAVY, 0.5), [0.24 * s, 0, 0.18]);
  return g;
};
/** Lengan yang tegang (otot) dengan dua kilat kecil. */
export const muscle3 = (skin = '#DDA47C') => {
  const g = g0();
  const up = cone([-0.95, -0.42, 0], [0.42, -0.42, 0], 0.27, 0.3), bi = ell([-0.12, -0.1, 0.02], [0.44, 0.34, 0.3]), fo = cone([0.48, -0.38, 0], [0.34, 0.5, 0.06], 0.26, 0.17), fi = ell([0.22, 0.72, 0.1], [0.27, 0.25, 0.24], 2.6);
  const f = (x: number, y: number, z: number) => smin(smin(smin(up(x, y, z), bi(x, y, z), 0.12), fo(x, y, z), 0.14), fi(x, y, z), 0.06);
  put(g, toGeo(surfaceNets(f, [-1.35, -0.85, -0.5], [0.9, 1.1, 0.5], 0.045)), M(skin, 0.55));
  put(g, rbox(0.5, 0.74, 0.74, 0.16), M('#4A6DB5', 0.85), [-1.0, -0.42, 0]);
  const z = (x: number, y: number, k: number, r: number) => put(g, extrude([[0.05, 0.36], [-0.2, -0.02], [-0.03, -0.02], [-0.09, -0.36], [0.2, 0.08], [0.02, 0.08], [0.15, 0.36]].map(([a, b]) => [a * k, b * k] as [number, number]), 0.08, 0.02), M('#F6C945', 0.4, {emissive: '#7a5600'}), [x, y, 0.2], [0, 0, r]);
  z(-0.5, 0.55, 1, 0.35);
  z(0.82, 0.12, 0.8, -0.5);
  return g;
};

/** Muka yang sakit kepala: mata terpejam rapat dan dua kilat merah. */
export const pening3 = (r = 0.72) => {
  const g = g0();
  put(g, sph(r), M('#F6C945', 0.42));
  const k = F('#241B3A');
  const on = (x: number, y: number): P3 => [x * r, y * r, Math.sqrt(Math.max(0, 1 - x * x - y * y)) * r + 0.01];
  for (const s of [-1, 1]) put(g, tube([on(0.5 * s, 0.27), on(0.2 * s, 0.14), on(0.5 * s, 0.01)], r * 0.055, 24), k, [0, 0, 0], [0, 0, 0], false);
  put(g, tube([-0.36, -0.24, -0.12, 0, 0.12, 0.24, 0.36].map((x, i) => on(x, -0.4 + (i % 2 ? 0.07 : -0.05))), r * 0.055, 40), k, [0, 0, 0], [0, 0, 0], false);
  for (const s of [-1, 1]) put(g, extrude([[0.05, 0.36], [-0.2, -0.02], [-0.03, -0.02], [-0.09, -0.36], [0.2, 0.08], [0.02, 0.08], [0.15, 0.36]].map(([a, b]) => [a * r * 1.25, b * r * 1.25] as [number, number]), 0.09, 0.02), M('#E5404B', 0.4), [0.86 * r * s, 0.98 * r, 0.25], [0, 0, 0.45 * -s]);
  return g;
};
/** Kerusi sekolah ringkas; asalan di lantai, tempat duduk di y = 1.5. */
export const chair3 = (c = '#5E7FB8') => {
  const g = g0();
  put(g, rbox(1.35, 0.14, 1.25, 0.06), M('#E0B07A', 0.6), [0, 1.5, 0]);
  put(g, rbox(1.35, 0.7, 0.12, 0.06), M('#E0B07A', 0.6), [0, 2.75, -0.62]);
  for (const x of [-1, 1]) {
    for (const z of [-1, 1]) put(g, cyl(0.06, 0.06, 1.5, 12), M(c, 0.5), [x * 0.58, 0.75, z * 0.54]);
    put(g, cyl(0.06, 0.06, 1.6, 12), M(c, 0.5), [x * 0.58, 2.3, -0.58]);
  }
  return g;
};

/* ---------- sekolah ---------- */
/** Meja murid (asalan di lantai); permukaan pada y = 2.7. */
export const desk3 = (book = true) => {
  const g = g0();
  put(g, rbox(3.1, 0.2, 1.5, 0.08), M('#E0B07A', 0.6), [0, 2.6, 0]);
  put(g, rbox(2.8, 0.5, 1.2, 0.06), M('#C9945C', 0.7), [0, 2.28, 0]);
  for (const x of [-1, 1]) for (const z of [-1, 1]) put(g, cyl(0.075, 0.075, 2.3, 14), M('#5E7FB8', 0.5), [x * 1.32, 1.12, z * 0.55]);
  for (const x of [-1, 1]) put(g, cyl(0.06, 0.06, 1.1, 12), M('#5E7FB8', 0.5), [x * 1.32, 0.55, 0], X90);
  if (book) {
    for (const s of [-1, 1]) {
      const o = put(g, rbox(0.72, 0.07, 0.95, 0.03), M('#ffffff', 0.75), [0.36 * s, 2.75, 0.12], [0.1, 0, 0.05 * s]);
      o.castShadow = false;
    }
    put(g, cyl(0.035, 0.035, 0.7, 10), M('#F6C945', 0.5), [1.05, 2.75, 0.2], [Math.PI / 2, 0, 0.5]);
  }
  return g;
};
/** Helaian buku latihan dengan tulisan besar. */
export const page3 = (s: string, w = 2.5, h = 1.7, c = NAVY, em = 0.62) => {
  const g = g0();
  put(g, rbox(w, h, 0.14, 0.12), M('#ffffff', 0.75));
  for (let i = 1; i < 6; i++) put(g, rbox(w - 0.1, 0.022, 0.01, 0.004), F('#BFD6F2'), [0, h / 2 - (i * h) / 6, 0.075], [0, 0, 0], false);
  put(g, rbox(0.022, h - 0.08, 0.01, 0.004), F('#F2A0B4'), [-w / 2 + 0.34, 0, 0.076], [0, 0, 0], false);
  for (let i = 0; i < 6; i++) put(g, tor(0.07, 0.022), M('#9A95BE', 0.35, {metalness: 0.4}), [-w / 2 + 0.03, h / 2 - 0.2 - (i * (h - 0.4)) / 5, 0.02], [0, 0.6, 0], false);
  g.add(label(s, em, c, [0.14, 0, 0.1], w - 0.75));
  return g;
};

/* ---------- mata ---------- */
/** Satu mata besar. gaze = [kiri-kanan, atas-bawah] radian; pupil putih untuk tanda bahaya. */
export const eye3 = (o: {gaze?: [number, number]; white?: boolean; iris?: string; skin?: string} = {}) => {
  const {gaze = [0, 0], white = false, iris = '#7A4A26', skin = '#E3AC88'} = o;
  const g = g0();
  put(g, sph(0.5), M('#ffffff', 0.18));
  const b = g0();
  const capG = (r: number, a: number) => new THREE.SphereGeometry(r, 36, 10, 0, Math.PI * 2, 0, a);
  put(b, capG(0.506, 0.6), M(iris, 0.25), [0, 0, 0], X90, false);
  put(b, capG(0.512, white ? 0.38 : 0.3), white ? F('#F4F7FF') : M('#120B12', 0.15), [0, 0, 0], X90, false);
  if (!white) put(b, sph(0.055), F('#ffffff'), [-0.12, 0.15, 0.475], [0, 0, 0], false);
  b.rotation.set(-gaze[1], gaze[0], 0);
  g.add(b);
  // kelopak
  const lid = M(skin, 0.6);
  put(g, new THREE.SphereGeometry(0.565, 36, 14, 0, Math.PI * 2, 0, 1.12), lid, [0, 0, 0], [-0.12, 0, 0]);
  put(g, new THREE.SphereGeometry(0.555, 36, 14, 0, Math.PI * 2, 0, 0.92), lid, [0, 0, 0], [Math.PI + 0.12, 0, 0]);
  const N = 24;
  const pts: V3[] = [];
  for (let i = 0; i <= N; i++) {
    const a = -1.25 + (i / N) * 2.5, el = Math.PI / 2 - 1.12;
    const v = new THREE.Vector3(Math.sin(a) * Math.cos(el), Math.sin(el), Math.cos(a) * Math.cos(el)).multiplyScalar(0.572).applyEuler(new THREE.Euler(-0.12, 0, 0));
    pts.push(v.toArray() as V3);
  }
  put(g, toGeo(sweep(pts, {segs: 8, caps: true, size: (t) => [0.03 * Math.sin(Math.PI * (0.08 + 0.84 * t)) + 0.008, 0.035]})), M('#2A1713', 0.6));
  return g;
};
/** Sepasang mata di atas kulit; `kind` = biasa, putih (satu anak mata putih) atau juling. */
export const eyes3 = (kind: 'biasa' | 'putih' | 'juling', skin = '#E3AC88') => {
  const g = g0();
  const l = eye3({skin}), r = eye3({skin, white: kind === 'putih', gaze: kind === 'juling' ? [-0.62, 0.02] : [0, 0]});
  l.position.x = -0.66;
  r.position.x = 0.66;
  g.add(l, r);
  for (const s of [-1, 1]) {
    const pts: V3[] = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12 - 0.5;
      pts.push([0.66 * s + t * 0.95, 0.74 + 0.14 * (1 - 4 * t * t) - 0.03 * t * s, 0.12]);
    }
    put(g, toGeo(sweep(pts, {segs: 8, caps: true, size: (t) => [0.07 * Math.sin(Math.PI * (0.12 + 0.76 * t)), 0.05]})), M('#3A241C', 0.7));
  }
  return g;
};
/** Bingkai gambar (polaroid) dengan isi. */
export const photo3 = (inner: THREE.Object3D, w = 3.2, h = 3.0, bg = '#E3AC88') => {
  const g = g0();
  put(g, rbox(w, h, 0.16, 0.08), M('#ffffff', 0.6));
  put(g, rbox(w - 0.36, h - 0.9, 0.04, 0.02), M(bg, 0.75), [0, 0.27, 0.08], [0, 0, 0], false);
  inner.position.set(0, 0.2, 0.18);
  g.add(inner);
  return g;
};
/** Botol titis mata terbalik dengan setitik ubat. */
export const eyeDrop3 = (c = '#2BB3A3') => {
  const g = g0();
  const b = g0();
  put(b, lathe([[0, 0.95], [0.4, 0.95], [0.46, 0.86], [0.46, 0.1], [0.38, -0.05], [0.2, -0.12], [0, -0.12]]), M('#DCEBFA', 0.4));
  put(b, cyl(0.468, 0.468, 0.5), M(c, 0.5), [0, 0.46, 0]);
  put(b, lathe([[0.2, -0.1], [0.2, -0.22], [0.07, -0.46], [0, -0.46]]), M(c, 0.4));
  const d0 = drop3('#ffffff', 0.17);
  d0.position.set(0, 0.45, 0.45);
  b.add(d0);
  b.position.y = 0.1;
  g.add(b);
  const d = drop3('#5BB8F2', 0.2);
  d.position.set(0, -0.72, 0);
  g.add(d);
  g.userData.drop = d;
  return g;
};
/** Kanta bulat berkilat. */
export const lens3 = (c = '#6157C5') => {
  const g = g0();
  put(g, tor(0.72, 0.085), M(c, 0.35));
  const m = put(g, sph(0.7), new THREE.MeshStandardMaterial({color: '#BFE6FF', roughness: 0.04, transparent: true, opacity: 0.55, depthWrite: false}), [0, 0, 0], [0, 0, 0], false);
  m.scale.z = 0.22;
  for (const [r, a] of [[0.24, 0.5], [0.44, 0.4]] as const) put(g, tor(r, 0.02), F('#ffffff', a), [0, 0, 0.17 - r * 0.12], [0, 0, 0], false);
  put(g, tube([[-0.42, 0.3, 0.14], [-0.3, 0.42, 0.14], [-0.14, 0.5, 0.13]], 0.04, 16), F('#ffffff', 0.9), [0, 0, 0], [0, 0, 0], false);
  return g;
};
/** Penutup sebelah mata untuk ujian; pemegang di asalan, cakera ke +y. */
export const occluder3 = () => {
  const g = g0();
  const d = put(g, sph(0.42), M('#26233A', 0.5), [0, 1.0, 0]);
  d.scale.z = 0.25;
  put(g, caps(0.075, 0.8), M('#26233A', 0.5), [0, 0.25, 0]);
  return g;
};
export const sun3 = (face = false) => {
  const g = g0();
  put(g, sph(0.56), M('#F6C945', 0.4, {emissive: '#6b4a00'}));
  const r = g0();
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    put(r, caps(0.075, i % 2 ? 0.2 : 0.3), M('#FFB02E', 0.4, {emissive: '#5a3000'}), [Math.cos(a) * 0.9, Math.sin(a) * 0.9, 0], [0, 0, a + Math.PI / 2]);
  }
  g.add(r);
  g.userData.rays = r;
  if (face) {
    for (const s of [-1, 1]) put(g, sph(0.065), F('#4A2A00'), [0.2 * s, 0.08, 0.52], [0, 0, 0], false);
    put(g, tor(0.17, 0.035, Math.PI), F('#4A2A00'), [0, -0.05, 0.54], [-0.2, 0, Math.PI], false);
  }
  return g;
};
export const tablet3 = () => {
  const g = g0();
  put(g, rbox(2.1, 1.5, 0.16, 0.16), M('#26233A', 0.4));
  const s = picture(1.86, 1.26, 372, (x, W, H) => {
    x.fillStyle = '#6D5AE0';
    x.fillRect(0, 0, W, H);
    x.fillStyle = '#F6C945';
    x.beginPath();
    x.arc(W * 0.8, H * 0.25, 30, 0, 7);
    x.fill();
    x.fillStyle = '#2BB3A3';
    x.beginPath();
    x.ellipse(W * 0.3, H * 1.05, W * 0.5, H * 0.36, 0, 0, 7);
    x.fill();
    x.fillStyle = '#ffffff';
    x.beginPath();
    x.arc(W / 2, H / 2, 58, 0, 7);
    x.fill();
    x.fillStyle = '#E5404B';
    x.beginPath();
    x.moveTo(W / 2 - 18, H / 2 - 30);
    x.lineTo(W / 2 + 34, H / 2);
    x.lineTo(W / 2 - 18, H / 2 + 30);
    x.fill();
  });
  s.position.z = 0.085;
  g.add(s);
  return g;
};
/** Bingkai gambar "dekat" (buku) atau "jauh" (bas sekolah), boleh dikaburkan. */
export const viewCard = (kind: 'dekat' | 'jauh', blur = 0, w = 3.0, h = 2.3) => {
  const g = g0();
  put(g, rbox(w + 0.24, h + 0.24, 0.18, 0.16), M('#ffffff', 0.6));
  const p = picture(w, h, 600, (x, W, H) => {
    const scene = document.createElement('canvas');
    scene.width = W;
    scene.height = H;
    const c = scene.getContext('2d')!;
    const rr = (a: number, b: number, ww: number, hh: number, r: number, col: string) => {
      c.fillStyle = col;
      c.beginPath();
      c.roundRect(a, b, ww, hh, r);
      c.fill();
    };
    if (kind === 'dekat') {
      c.fillStyle = '#D9A066';
      c.fillRect(0, 0, W, H);
      rr(54, 60, W - 108, H - 112, 20, '#E4629F');
      rr(70, 48, W / 2 - 74, H - 112, 14, '#FFFDF5');
      rr(W / 2 + 4, 48, W / 2 - 74, H - 112, 14, '#FFFDF5');
      c.fillStyle = '#1E1A4A';
      c.textAlign = 'center';
      c.font = '800 150px Montserrat, sans-serif';
      c.fillText('A', W * 0.29, H * 0.6);
      c.fillText('B', W * 0.71, H * 0.6);
    } else {
      const gr = c.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, '#7CC8F5');
      gr.addColorStop(1, '#E3F6FF');
      c.fillStyle = gr;
      c.fillRect(0, 0, W, H);
      c.fillStyle = '#6FBF5B';
      c.fillRect(0, H * 0.62, W, H);
      c.fillStyle = '#6B6880';
      c.fillRect(0, H * 0.78, W, H);
      rr(W * 0.2, H * 0.16, W * 0.6, H * 0.64, 34, '#F6B92B');
      rr(W * 0.26, H * 0.34, W * 0.48, H * 0.2, 14, '#3A4C86');
      rr(W * 0.3, H * 0.19, W * 0.4, H * 0.12, 10, '#1E1A4A');
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.font = '800 50px Montserrat, sans-serif';
      c.fillText('SEKOLAH', W * 0.5, H * 0.285);
      c.fillStyle = '#1E1A4A';
      c.font = '800 84px Montserrat, sans-serif';
      c.fillText('12', W * 0.5, H * 0.72);
      for (const s of [0.27, 0.73]) {
        c.fillStyle = '#FFF6D0';
        c.beginPath();
        c.arc(W * s, H * 0.66, 22, 0, 7);
        c.fill();
        rr(W * s - 30, H * 0.79, 60, 38, 12, '#26233A');
      }
    }
    if (blur) x.filter = `blur(${blur}px)`;
    const m = blur * 1.6;
    x.drawImage(scene, -m, -m, W + 2 * m, H + 2 * m);
  });
  p.position.z = 0.1;
  g.add(p);
  return g;
};
/** Pokok besar dengan daun satu demi satu (asalan di lantai). */
export const leafTree = (n = 1500, s = 1) => {
  const g = g0();
  const pts: V3[] = [[0, 0, 0], [0.1, 1.4, 0], [-0.05, 2.8, 0], [0.1, 4.4, 0]];
  put(g, toGeo(sweep(pts, {segs: 16, size: (t) => [0.62 - 0.26 * t + 0.25 * Math.max(0, 0.18 - t) * 4, 0.6 - 0.26 * t + 0.2 * Math.max(0, 0.18 - t) * 4]})), M('#8A5F43', 0.9));
  for (const [x, y, r] of [[-1.5, 5.4, 0.5], [1.6, 5.6, 0.45]] as const) put(g, tube([[0.05, 3.1, 0], [x * 0.5, 4.3, 0.1], [x, y, 0.1]], 0.2 * r * 2, 20), M('#8A5F43', 0.9));
  const B: [number, number, number, number][] = [[0, 6.9, 0, 2.0], [-1.9, 5.9, 0.2, 1.45], [1.95, 6.0, 0.1, 1.5], [-1.1, 8.1, 0, 1.45], [1.2, 8.2, -0.1, 1.4], [0.1, 9.2, 0, 1.2], [0.2, 5.7, 0.7, 1.2]];
  B.forEach(([x, y, z, r]) => put(g, sph(r * 0.93), M('#3C8F46', 0.95), [x, y, z]));
  const geo = new THREE.SphereGeometry(1, 8, 6);
  geo.scale(0.12, 0.22, 0.035);
  const m = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.7}), n);
  const cs = ['#4FAE4E', '#6CC456', '#3F9C49', '#8AD35E', '#57B85A'].map((c) => new THREE.Color(c));
  const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) {
    const [x, y, z, r] = B[Math.floor(rnd(i) * B.length)];
    const u = rnd(i + 0.31) * 2 - 1, a = rnd(i + 0.77) * Math.PI * 2, q = Math.sqrt(1 - u * u);
    const d = new THREE.Vector3(q * Math.cos(a), u, Math.abs(q * Math.sin(a)) * (rnd(i + 0.2) > 0.18 ? 1 : -1));
    o.position.set(x, y, z).addScaledVector(d, r * (0.94 + 0.12 * rnd(i + 0.5)));
    o.lookAt(o.position.clone().add(d));
    o.rotateZ((rnd(i + 0.9) - 0.5) * 2.6);
    o.scale.setScalar(0.85 + 0.5 * rnd(i + 0.4));
    o.updateMatrix();
    m.setMatrixAt(i, o.matrix);
    m.setColorAt(i, cs[Math.floor(rnd(i + 0.6) * cs.length)]);
  }
  m.castShadow = true;
  m.receiveShadow = true;
  g.add(m);
  g.scale.setScalar(s);
  return g;
};

/* ---------- dipakai pada watak (ruang kepala / badan) ---------- */
/** Jerawat di pipi dan dahi, tepat pada permukaan muka (ruang kepala, asalan paras mata). */
export const acne3 = (kind: keyof typeof HEADS = 'woman') => {
  const g = g0();
  const f = faceSDF(HEADS[kind]);
  ([[-0.58, -0.4, 0.05], [-0.44, -0.56, 0.042], [-0.7, -0.28, 0.036], [-0.36, -0.36, 0.032], [0.6, -0.38, 0.05], [0.46, -0.56, 0.042], [0.7, -0.52, 0.034], [0.34, 0.66, 0.036], [0.18, 0.72, 0.03]] as const).forEach(([x, y, r]) => {
    const o = put(g, sph(r), M('#DB4C62', 0.5), frontOf(f, x, y, 0), [0, 0, 0], false);
    o.scale.z = 0.55;
  });
  return g;
};
/** Bulu halus di dagu: pendek, nipis, warna lembut. */
export const chinHair3 = (kind: keyof typeof HEADS = 'woman') => {
  const g = g0();
  const f = faceSDF(HEADS[kind]);
  for (let i = 0; i < 11; i++) {
    const x = (i - 5) * 0.05, y = -0.8 - 0.07 * (i % 3) + 0.012 * Math.abs(i - 5);
    const [, , z] = frontOf(f, x, y, 0);
    put(g, tube([[x, y, z - 0.01], [x * 1.08, y - 0.035, z + 0.02], [x * 1.18, y - 0.075, z + 0.022]], 0.0065, 8), M('#6B4A3C', 0.8), [0, 0, 0], [0, 0, 0], false);
  }
  return g;
};
/** Bedung bayi (ruang badan bayi): menutup badan, hanya muka kelihatan. */
export const swaddle3 = (c = '#FFF1D6', c2 = '#F6C945') => {
  const g = g0();
  const a = ell([0, 2.55, 0], [1.28, 2.05, 1.05], 2.2);
  put(g, toGeo(surfaceNets((x, y, z) => a(x, y, z) - 0.02 * Math.sin(y * 7 + x * 3), [-1.6, 0.2, -1.4], [1.6, 4.9, 1.4], 0.09)), M(c, 0.9));
  const pts: V3[] = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20, y = 4.0 - 2.7 * t, x = -0.95 + 1.9 * t;
    pts.push([x, y, 1.05 * Math.sqrt(Math.max(0.05, 1 - (x / 1.32) ** 2 - ((y - 2.55) / 2.1) ** 2)) + 0.03]);
  }
  put(g, toGeo(sweep(pts, {segs: 8, caps: true, size: () => [0.1, 0.05]})), M(c2, 0.8));
  return g;
};
/** Tanda semak besar. */
export const ok3 = () => check3(0.5);
