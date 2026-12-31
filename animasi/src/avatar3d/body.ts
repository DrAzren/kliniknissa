// Badan & pakaian. Asalan = lantai, unit sama dengan kepala. Bahagian yang bergerak (lengan, kaki, tangan) ialah
// jejaring tegar yang digantung pada tulang; badan ialah SDF supaya kain kelihatan tebal dan bulat di hujungnya.
import {catmull, cone, ell, MeshData, mergeMesh, mix, norm, occlusion, SDF, smax, smin, smooth, sub, surfaceNets, sweep, trace, V3} from './geo';

export type BodyShape = {
  /** paras mata dari lantai */ eye: number;
  chin: number;
  neckR: number;
  shoulder: V3;
  hem: number;
  hip: V3;
  knee: number;
  ankle: number;
  /** profil badan: [y, separuh lebar, separuh tebal, z] dari atas ke bawah */
  torso: [number, number, number, number][];
  arm: {r: number; wrist: number; upper: number; fore: number};
  hand: number;
  leg: number;
  shoe: number;
};

const MAN: BodyShape = {
  eye: 8.2, chin: 7.08, neckR: 0.27, shoulder: [0.84, 6.14, -0.12], hem: 4.1, hip: [0.49, 4.05, -0.08], knee: 2.35, ankle: 0.62,
  torso: [[6.86, 0.3, 0.3, -0.16], [6.74, 0.56, 0.36, -0.15], [6.58, 0.86, 0.43, -0.13], [6.3, 1.02, 0.51, -0.1], [5.8, 0.96, 0.61, -0.06], [5.0, 0.91, 0.65, -0.04], [4.4, 0.95, 0.65, -0.04], [4.05, 0.98, 0.65, -0.04]],
  arm: {r: 0.265, wrist: 0.197, upper: 1.38, fore: 1.28}, hand: 1, leg: 0.47, shoe: 1,
};
const WOMAN: BodyShape = {
  ...MAN, eye: 7.75, chin: 6.68, neckR: 0.22, shoulder: [0.72, 5.78, -0.12], hem: 3.6, hip: [0.44, 3.85, -0.08], knee: 2.2, ankle: 0.58,
  torso: [[6.46, 0.26, 0.26, -0.15], [6.34, 0.48, 0.32, -0.14], [6.2, 0.72, 0.39, -0.12], [5.94, 0.87, 0.48, -0.08], [5.42, 0.83, 0.62, -0.02], [4.8, 0.76, 0.58, -0.03], [4.2, 0.86, 0.64, -0.05], [3.55, 0.96, 0.7, -0.05]],
  arm: {r: 0.235, wrist: 0.18, upper: 1.3, fore: 1.2}, hand: 0.88, leg: 0.45, shoe: 0.88,
};
const CHILD: BodyShape = {
  ...MAN, eye: 5.35, chin: 4.37, neckR: 0.23, shoulder: [0.6, 3.76, -0.1], hem: 2.45, hip: [0.36, 2.4, -0.06], knee: 1.42, ankle: 0.46,
  torso: [[4.26, 0.24, 0.24, -0.13], [4.17, 0.42, 0.3, -0.12], [4.05, 0.62, 0.36, -0.1], [3.82, 0.74, 0.43, -0.06], [3.4, 0.7, 0.52, -0.02], [2.9, 0.74, 0.56, 0.0], [2.4, 0.78, 0.55, -0.02]],
  arm: {r: 0.2, wrist: 0.16, upper: 0.92, fore: 0.84}, hand: 0.76, leg: 0.38, shoe: 0.8,
};
const ELDER: BodyShape = {
  ...MAN, eye: 7.8, chin: 6.66, neckR: 0.25, shoulder: [0.8, 5.76, -0.12], hem: 3.75, hip: [0.47, 3.8, -0.08], knee: 2.2, ankle: 0.6,
  torso: [[6.45, 0.29, 0.29, -0.14], [6.33, 0.53, 0.36, -0.13], [6.17, 0.82, 0.43, -0.12], [5.88, 0.98, 0.52, -0.08], [5.3, 0.92, 0.68, 0.0], [4.6, 0.96, 0.76, 0.04], [4.1, 0.98, 0.72, 0.0], [3.7, 0.98, 0.68, -0.02]],
  arm: {r: 0.25, wrist: 0.19, upper: 1.32, fore: 1.22}, hand: 0.95, leg: 0.47, shoe: 0.96,
};
export const BODIES = {man: MAN, woman: WOMAN, child: CHILD, elder: ELDER, elderWoman: {...WOMAN, eye: 7.5, chin: 6.43}, baby: CHILD};

const prof = (t: BodyShape['torso'], y: number): [number, number, number] => {
  if (y >= t[0][0]) return [t[0][1], t[0][2], t[0][3]];
  for (let i = 1; i < t.length; i++)
    if (y >= t[i][0]) {
      const a = t[i - 1], b = t[i];
      const p = t[Math.max(0, i - 2)], n = t[Math.min(t.length - 1, i + 1)];
      const u = (y - a[0]) / (b[0] - a[0]);
      const c = (k: 1 | 2 | 3) => {
        const m0 = ((b[k] - p[k]) / (b[0] - p[0] || 1)) * (b[0] - a[0]);
        const m1 = ((n[k] - a[k]) / (n[0] - a[0] || 1)) * (b[0] - a[0]);
        const u2 = u * u, u3 = u2 * u;
        return (2 * u3 - 3 * u2 + 1) * a[k] + (u3 - 2 * u2 + u) * m0 + (-2 * u3 + 3 * u2) * b[k] + (u3 - u2) * m1;
      };
      return [c(1), c(2), c(3)];
    }
  const l = t[t.length - 1];
  return [l[1], l[2], l[3]];
};

export const torsoSDF = (b: BodyShape, grow: number, top: number, bottom: number, round = 0.07): SDF => {
  const e = 2.5;
  return (x, y, z) => {
    const yy = Math.max(bottom, Math.min(top, y));
    const [w, d, c] = prof(b.torso, yy);
    const a = w + grow, q = d + grow;
    const ux = Math.abs(x) / a, uz = Math.abs(z - c) / q;
    const g = Math.pow(Math.pow(ux, e) + Math.pow(uz, e), 1 / e);
    let r: number;
    if (g < 0.05) r = -Math.min(a, q);
    else {
      const gx = Math.pow(ux, e - 1) / a, gz = Math.pow(uz, e - 1) / q;
      r = (g - 1) / Math.max(Math.pow(g, 1 - e) * Math.hypot(gx, gz), 0.2);
    }
    return smax(r, Math.max(y - top, bottom - y), round);
  };
};

/** Titik di permukaan hadapan (atau belakang) badan. */
export const frontOf = (f: SDF, x: number, y: number, off = 0.01, back = false): V3 => {
  const s = back ? -1 : 1;
  const t = trace(f, [x, y, 2.5 * s], [0, 0, -s], 4);
  return [x, y, t < 0 ? 0 : s * (2.5 - t + off)];
};
/** Garis jahitan yang memeluk permukaan. */
export const seam = (f: SDF, pts: [number, number][], r = 0.013, n = 24): MeshData => {
  const flat = catmull(pts.map(([x, y]) => [x, y, 0] as V3), n);
  return sweep(flat.map((p) => frontOf(f, p[0], p[1], 0.002)), {segs: 5, size: () => [r, r], up: [0, 0, 1]});
};
export const panel = (f: SDF, x0: number, x1: number, y0: number, y1: number, rr = 0.07): MeshData => {
  const pts: V3[] = [];
  const P = (x: number, y: number) => pts.push(frontOf(f, x, y, 0.002));
  for (let i = 0; i <= 8; i++) P(x0, mix(y1, y0 + rr, i / 8));
  for (let i = 1; i <= 4; i++) P(x0 + rr - rr * Math.cos((i / 4) * Math.PI / 2), y0 + rr - rr * Math.sin((i / 4) * Math.PI / 2));
  for (let i = 1; i <= 7; i++) P(mix(x0 + rr, x1 - rr, i / 7), y0);
  for (let i = 1; i <= 4; i++) P(x1 - rr + rr * Math.sin((i / 4) * Math.PI / 2), y0 + rr - rr * Math.cos((i / 4) * Math.PI / 2));
  for (let i = 1; i <= 8; i++) P(x1, mix(y0 + rr, y1, i / 8));
  return mergeMesh([
    sweep(pts, {segs: 5, size: () => [0.013, 0.013], up: [0, 0, 1]}),
    sweep(Array.from({length: 9}, (_, i) => frontOf(f, mix(x0, x1, i / 8), y1, 0.004)), {segs: 6, size: () => [0.024, 0.016], up: [0, 0, 1], caps: true}),
  ]);
};

const cloth = (f: SDF, occ: SDF, lo: V3, hi: V3, cell = 0.06, reach = 0.6): MeshData =>
  surfaceNets(f, lo, hi, cell, (p, n) => {
    const a = occlusion(occ, p, n, reach);
    const v = mix(0.42, 1, a);
    return [v, v, v];
  });

export type Top = {main: MeshData[]; trim: MeshData[]; inner: MeshData[]; skin: MeshData[]; surf: SDF};

/** Baju atas. `chinY` untuk bayang di bawah dagu. */
export const buildTop = (kind: string, b: BodyShape, headOcc: SDF): Top => {
  const s = b.shoulder;
  const topY = b.torso[0][0];
  const k = s[0] / 0.84; // skala ikut lebar bahu
  const lo: V3 = [-1.4 * k, b.hem - 0.25, -1.1], hi: V3 = [1.4 * k, topY + 0.3, 1.1];
  const neck = cone([0, topY - 0.35, -0.16], [0, b.chin + 0.45, -0.1], b.neckR * 1.05, b.neckR);
  const chest = ell([0, topY - 0.36, -0.08], [0.56 * k, 0.42 * k, 0.4]);
  const skinF: SDF = (x, y, z) => smin(neck(x, y, z), chest(x, y, z), 0.25);
  const occ = (f: SDF): SDF => (x, y, z) => Math.min(f(x, y, z), headOcc(x, y - b.eye, z));
  const skin = surfaceNets(skinF, [-0.9 * k, topY - 0.9, -0.8], [0.9 * k, b.chin + 0.6, 0.7], 0.05, (p, n) => {
    const a = occlusion(occ(skinF), p, n, 0.8);
    return [mix(0.66, 1, a), mix(0.42, 1, a), mix(0.34, 1, a)];
  });
  const shell = torsoSDF(b, 0.0, topY + 0.02, b.hem, 0.08);
  const yV = topY - 0.98 * k;
  const isV = kind === 'scrubs';
  // lubang leher: V untuk skrub, bulat untuk yang lain
  const vCut: SDF = (x, y, z) => Math.max((Math.abs(x) - (y - yV) * 0.47) * 0.9, -(z + 0.12), y - topY - 1);
  const ring = ell([0, topY + 0.1, 0.02], [0.4 * k, 0.32 * k, 0.5]);
  const hole = cone([0, topY - 0.02, -0.14], [0, topY + 0.5, -0.12], b.neckR + 0.02, b.neckR + 0.1);
  const open: SDF = isV ? (x, y, z) => Math.min(vCut(x, y, z), hole(x, y, z)) : (x, y, z) => smin(ring(x, y, z), hole(x, y, z), 0.05);
  const shirt: SDF = (x, y, z) => smax(shell(x, y, z), -open(x, y, z), 0.035);
  const main = [cloth(shirt, occ(shirt), lo, hi, 0.055)];
  const trim: MeshData[] = [];
  const inner: MeshData[] = [];
  if (isV) {
    // jalur kolar V
    const pts: V3[] = [];
    for (let i = 0; i <= 22; i++) {
      const t = i / 22; // 0 belakang leher -> 1 hujung V
      if (t < 0.32) {
        const a = mix(Math.PI, Math.PI * 0.42, t / 0.32);
        pts.push([Math.sin(a) * 0.4 * k, topY - 0.03 + Math.max(0, -Math.cos(a)) * 0.02, -0.16 + Math.cos(a) * 0.35]);
      } else {
        const u = (t - 0.32) / 0.68;
        const y = mix(topY - 0.05, yV, u);
        pts.push(frontOf(shell, Math.max(0.0, (y - yV) * 0.47 + 0.045 * (1 - u)), y, 0.005));
      }
    }
    const up = pts.map((p) => norm(sub(p, [0, p[1] - 0.25, -0.2])));
    for (const m of [1, -1]) {
      const q = pts.map((p) => [p[0] * m, p[1], p[2] + (m < 0 ? 0.004 : 0)] as V3);
      const c = catmull(q, 40);
      const cu = catmull(up.map((p) => [p[0] * m, p[1], p[2]] as V3), 40);
      trim.push(sweep(c, {segs: 8, up: cu, size: () => [0.062, 0.026], caps: true}));
    }
    // baju dalam putih
    const tee = torsoSDF(b, -0.055, topY - 0.3, b.hem + 0.6, 0.08);
    const teeCut = ell([0, topY - 0.06, 0.1], [0.36 * k, 0.4 * k, 0.6]);
    inner.push(surfaceNets((x, y, z) => smax(tee(x, y, z), -teeCut(x, y, z), 0.04), [-0.75 * k, yV - 0.25, -0.1], [0.75 * k, topY, 0.9], 0.036, (p) => {
      const v = mix(0.72, 1, smooth(yV, yV + 0.4, p[1]));
      return [v, v, v];
    }));
    const nk: V3[] = [];
    for (let i = 0; i <= 20; i++) {
      const a = mix(-1.35, 1.35, i / 20);
      nk.push(frontOf(tee, Math.sin(a) * 0.355 * k, topY - 0.06 - Math.cos(a) * 0.395 * k, 0.002));
    }
    inner.push(sweep(catmull(nk, 40), {segs: 7, up: [0, 0, 1], size: () => [0.03, 0.022], caps: true, color: () => [1, 1, 1]}));
    // poket
    trim.push(panel(shell, 0.26 * k, 0.72 * k, mix(b.hem, topY, 0.42), mix(b.hem, topY, 0.61)));
    for (const m of [1, -1]) {
      const [x0, x1] = m > 0 ? [0.26 * k, 0.8 * k] : [-0.8 * k, -0.26 * k];
      trim.push(panel(shell, x0, x1, mix(b.hem, topY, 0.1), mix(b.hem, topY, 0.31)));
    }
  } else {
    // ribbing leher bulat
    const pts: V3[] = [];
    for (let i = 0; i < 40; i++) {
      const a = (i / 40) * Math.PI * 2;
      const x = Math.sin(a) * 0.385 * k, z = -0.12 + Math.cos(a) * (Math.cos(a) > 0 ? 0.42 : 0.3);
      pts.push([x, topY - 0.02 - (Math.cos(a) > 0 ? Math.cos(a) * 0.17 : 0), z]);
    }
    trim.push(sweep(pts, {segs: 8, closed: true, up: pts.map((p) => norm([p[0], 0.55, p[2] + 0.12])), size: () => [0.05, 0.035]}));
  }
  // jahitan tepi bawah
  const hemPts: V3[] = [];
  const [hw, hd, hz] = prof(b.torso, b.hem + 0.13);
  for (let i = 0; i < 60; i++) {
    const a = (i / 60) * Math.PI * 2;
    const c = Math.cos(a), q = Math.sin(a);
    const m = 1 / Math.pow(Math.pow(Math.abs(c), 2.5) + Math.pow(Math.abs(q), 2.5), 1 / 2.5);
    hemPts.push([c * m * (hw + 0.004), b.hem + 0.13, hz + q * m * (hd + 0.004)]);
  }
  trim.push(sweep(hemPts, {segs: 5, closed: true, size: () => [0.012, 0.012]}));
  return {main, trim, inner, skin: [skin], surf: shell};
};

/* ---------- anggota (dibina sepanjang -y dari sendi) ---------- */
export const limb = (l: number, r0: number, r1: number, tint: 'skin' | 'cloth', opts: {bulge?: number; topDark?: number; endDark?: number} = {}): MeshData => {
  const n = 22;
  const pts: V3[] = [];
  const rs: number[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    // hujung bulat (hemisfera) di kedua-dua sendi
    let y: number, r: number;
    if (t < 0.2) {
      const a = (1 - t / 0.2) * (Math.PI / 2);
      y = r0 * Math.sin(a);
      r = r0 * Math.cos(a);
    } else if (t > 0.8) {
      const a = ((t - 0.8) / 0.2) * (Math.PI / 2);
      y = -l - r1 * Math.sin(a);
      r = r1 * Math.cos(a);
    } else {
      const u = (t - 0.2) / 0.6;
      y = -l * u;
      r = mix(r0, r1, u) + (opts.bulge ?? 0) * Math.sin(Math.PI * Math.min(1, u * 1.35)) * 0.5;
    }
    pts.push([0, y, 0]);
    rs.push(Math.max(r, 0.002));
  }
  return sweep(pts, {
    segs: 20,
    up: [0, 0, 1],
    size: (_, i) => [rs[i], rs[i]],
    color: (_, a) => {
      void a;
      return tint === 'skin' ? [1, 1, 1] : [1, 1, 1];
    },
  });
};

/** Lengan lentur: satu tiub dari bahu ke pergelangan, siku membulat (tiada sambungan). `end` = bahagian lengan bawah yang ditutup. */
export const armTube = (S: V3, E: V3, W0: V3, r0: number, rE: number, r1: number, end = 1): MeshData => {
  const W: V3 = [mix(E[0], W0[0], end), mix(E[1], W0[1], end), mix(E[2], W0[2], end)];
  const a = sub(E, S), b = sub(W, E);
  const la = Math.hypot(...a), lb = Math.hypot(...b);
  const rho = Math.min(0.46, la * 0.42, lb * 0.42);
  const P1: V3 = [E[0] - (a[0] / la) * rho, E[1] - (a[1] / la) * rho, E[2] - (a[2] / la) * rho];
  const P2: V3 = [E[0] + (b[0] / lb) * rho, E[1] + (b[1] / lb) * rho, E[2] + (b[2] / lb) * rho];
  const pts: V3[] = [], rs: number[] = [];
  const push = (p: V3, u: number) => {
    pts.push(p);
    rs.push(u < 0.5 ? mix(r0, rE, u * 2) : mix(rE, r1, (u - 0.5) * 2) + 0.022 * Math.sin(Math.PI * Math.min(1, (u - 0.5) * 2.6)));
  };
  for (let i = 0; i < 8; i++) push([mix(S[0], P1[0], i / 8), mix(S[1], P1[1], i / 8), mix(S[2], P1[2], i / 8)], (i / 8) * 0.38);
  for (let i = 0; i <= 10; i++) {
    const t = i / 10, q = 1 - t;
    push([0, 1, 2].map((k) => q * q * P1[k] + 2 * q * t * E[k] + t * t * P2[k]) as V3, 0.38 + t * 0.24);
  }
  for (let i = 1; i <= 8; i++) push([mix(P2[0], W[0], i / 8), mix(P2[1], W[1], i / 8), mix(P2[2], W[2], i / 8)], 0.62 + (i / 8) * 0.38);
  let n: V3 = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  if (Math.hypot(...n) < 1e-3 * la * lb) n = Math.abs(a[2]) < 0.8 * la ? [0, 0, 1] : [1, 0, 0];
  return sweep(pts, {segs: 20, up: norm(n), size: (_, i) => [rs[i], rs[i]], caps: true});
};

/** Lengan baju pendek: tiub longgar dengan kelim. */
export const shortSleeve = (l: number, r0: number, r1: number): {main: MeshData; trim: MeshData} => {
  const f: SDF = (x, y, z) => {
    const outer = cone([0, 0.02, 0], [0, -l * 2.2, 0], r0, r0 + (r1 - r0) * 2.2)(x, y, z);
    const body = smax(outer, -l - y, 0.05);
    const inn = cone([0, -l * 0.62, 0], [0, -l * 1.6, 0], r1 * 0.6, r1 * 0.9)(x, y, z);
    return smax(body, -inn, 0.03);
  };
  const main = surfaceNets(f, [-r1 - 0.2, -l - 0.1, -r1 - 0.2], [r1 + 0.2, r0 + 0.15, r1 + 0.2], 0.042, (p) => {
    const rr = Math.hypot(p[0], p[2]);
    const v = p[1] < -l * 0.6 && rr < r1 * 0.86 ? 0.35 : 1;
    return [v, v, v];
  });
  const ring: V3[] = [];
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    const rr = mix(r0, r1, (l - 0.11) / l) + 0.002;
    ring.push([Math.cos(a) * rr, -l + 0.11, Math.sin(a) * rr]);
  }
  return {main, trim: sweep(ring, {segs: 5, closed: true, size: () => [0.012, 0.012]})};
};

export const buildShoe = (s: number): {upper: MeshData; sole: MeshData; lace: MeshData} => {
  // asalan = buku lali di (0, 0.62); tapak di y = 0
  const f1 = ell([0, 0.3, 0.34], [0.33, 0.34, 0.62], 2.4);
  const f2 = ell([0, 0.42, -0.08], [0.3, 0.44, 0.34], 2.3);
  const flat: SDF = (x, y, z) => smax(smin(f1(x, y, z), f2(x, y, z), 0.2), 0.1 - y, 0.03);
  const collar = ell([0, 0.92, -0.1], [0.24, 0.3, 0.26]);
  const up: SDF = (x, y, z) => smax(flat(x, y, z), -collar(x, y, z), 0.04);
  const so1 = ell([0, 0.1, 0.32], [0.375, 0.3, 0.68], 2.6), so2 = ell([0, 0.1, -0.1], [0.34, 0.3, 0.38], 2.5);
  const sole: SDF = (x, y, z) => smax(smin(so1(x, y, z), so2(x, y, z), 0.15), Math.max(y - 0.17, -y), 0.05);
  const occ: SDF = (x, y, z) => Math.min(up(x, y, z), sole(x, y, z));
  const c = (lo: number) => (p: V3, n: V3): V3 => {
    const v = mix(lo, 1, occlusion(occ, p, n, 0.3));
    return [v, v, v];
  };
  const scale = (m: MeshData): MeshData => {
    for (let i = 0; i < m.pos.length; i++) m.pos[i] *= s;
    return m;
  };
  const laces: MeshData[] = [];
  for (let i = 0; i < 3; i++) {
    const z = 0.34 + i * 0.13;
    const pts = [-0.13, -0.06, 0, 0.06, 0.13].map((x) => {
      const t = trace(up, [x, 1.4, z], [0, -1, 0], 2);
      return [x, 1.4 - t + 0.012, z] as V3;
    });
    laces.push(sweep(pts, {segs: 6, size: () => [0.028, 0.02], caps: true, up: [0, 1, 0]}));
  }
  return {
    upper: scale(surfaceNets(up, [-0.5, 0, -0.6], [0.5, 1.05, 1.15], 0.045, c(0.6))),
    sole: scale(surfaceNets(sole, [-0.5, -0.1, -0.6], [0.5, 0.35, 1.15], 0.04, c(0.75))),
    lace: scale(mergeMesh(laces)),
  };
};

/** Stetoskop tergantung di leher. `wrap` = lilitan tudung: tiub melingkar di luar kain dan lebih jauh dari tengah. */
export const buildStethoscope = (b: BodyShape, surf0: SDF, wrap?: SDF): {tube: MeshData; metal: MeshData; disc: MeshData} => {
  const topY = b.torso[0][0];
  const k = b.shoulder[0] / 0.84;
  const wide = wrap ? 0.14 : 0;
  const surf: SDF = wrap ? (x, y, z) => Math.min(surf0(x, y, z), wrap(x, y, z)) : surf0;
  const on = (x: number, y: number, o = 0.075) => frontOf(surf, x * k + Math.sign(x) * wide, topY + y * k, o);
  const behind: V3[] = [-88, -120, -150, 180, 150, 120, 88].map((d) => {
    const a = (d * Math.PI) / 180;
    if (wrap) {
      // cari permukaan luar kain dari arah luar
      const y = topY + 0.1 - Math.cos(a) * 0.05;
      const n: V3 = [Math.sin(a), 0, Math.cos(a)];
      const t = trace(surf, [n[0] * 2, y, n[2] * 2], [-n[0], 0, -n[2]], 2);
      const r = 2 - (t < 0 ? 1.3 : t) + 0.045;
      return [n[0] * r, y, n[2] * r] as V3;
    }
    return [Math.sin(a) * 0.5 * k, topY - 0.04 - Math.cos(a) * 0.1, -0.14 + Math.cos(a) * 0.42] as V3;
  });
  const yoke = on(-0.42, -0.82);
  const main = sweep(catmull([yoke, on(-0.46, -0.6), on(-0.5, -0.32), ...behind, on(0.52, -0.32), on(0.5, -0.7), on(0.47, -0.92)], 80), {segs: 10, size: () => [0.062, 0.062], caps: true});
  // pangkal Y + dua tiub logam ke telinga
  const parts: MeshData[] = [main];
  const metal: MeshData[] = [];
  for (const s of [-1, 1]) {
    const a = on(-0.42 + s * 0.12, -0.98), c = on(-0.42 + s * 0.2, -1.22, 0.09);
    parts.push(sweep(catmull([yoke, a, c], 14), {segs: 10, size: () => [0.066, 0.066], caps: true}));
    const d = on(-0.42 + s * 0.17, -1.55, 0.1), e = on(-0.42 + s * 0.0, -1.83, 0.12), g = on(-0.42 - s * 0.16, -1.9, 0.13 + s * 0.02);
    metal.push(sweep(catmull([c, d, e, g], 22), {segs: 9, size: () => [0.036, 0.036], caps: true}));
    const g2 = on(-0.42 - s * 0.25, -1.9, 0.13 + s * 0.02);
    parts.push(sweep([g, [mix(g[0], g2[0], 0.5), g[1], g[2]], g2], {segs: 10, size: (t) => [mix(0.055, 0.068, t), mix(0.055, 0.068, t)], caps: true}));
  }
  const q = on(0.47, -1.06, 0.05);
  const disc: MeshData[] = [];
  const puck = (r: number, z0: number, z1: number) => {
    const n = 8;
    const pts: V3[] = [], rs: number[] = [];
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      pts.push([q[0], q[1], mix(q[2] + z0, q[2] + z1, t)]);
      rs.push(r * (i === 0 || i === n - 1 ? 0.9 : 1));
    }
    return sweep(pts, {segs: 28, up: [0, 1, 0], size: (_, i) => [rs[i], rs[i]], caps: true});
  };
  disc.push(puck(0.2, -0.05, 0.09), puck(0.13, 0.06, 0.14), puck(0.085, 0.1, 0.165));
  return {tube: mergeMesh(parts), metal: mergeMesh(metal), disc: mergeMesh(disc)};
};

export const buildWatch = (r: number): {band: MeshData; face: MeshData} => {
  const ring: V3[] = [];
  for (let i = 0; i < 30; i++) {
    const a = (i / 30) * Math.PI * 2;
    ring.push([Math.cos(a) * (r + 0.018), 0.05, Math.sin(a) * (r + 0.018)]);
  }
  const band = sweep(ring, {segs: 8, closed: true, up: [0, 1, 0], size: () => [0.03, 0.085]});
  const f = (x: number, y: number, z: number) => {
    const qx = Math.abs(x) - 0.13 + 0.05, qy = Math.abs(y - 0.05) - 0.155 + 0.05, qz = Math.abs(z + r + 0.05) - 0.055 + 0.03;
    return Math.hypot(Math.max(qx, 0), Math.max(qy, 0), Math.max(qz, 0)) + Math.min(Math.max(qx, qy, qz), 0) - 0.045;
  };
  return {band, face: surfaceNets(f, [-0.25, -0.2, -r - 0.2], [0.25, 0.3, -r + 0.1], 0.03)};
};
