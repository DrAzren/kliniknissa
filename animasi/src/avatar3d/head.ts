// Kepala: bentuk SDF + peta permukaan muka (untuk lekatkan mata, kening, mulut, cermin mata).
// Unit: 1 = separuh lebar pipi orang dewasa. Asalan = paras mata. +z = depan, +y = atas, +x = kanan penonton.
import {cone, ell, MeshData, mix, norm, occlusion, rotated, SDF, smax, smin, smooth, surfaceNets, trace, union, V3} from './geo';

export type HeadShape = {
  /** lebar rahang/pipi */ jaw: number;
  /** panjang dagu ke bawah */ chin: number;
  /** tinggi tempurung */ skull: number;
  /** saiz telinga */ ear: number;
  /** saiz hidung */ nose: number;
  /** jarak mata dari tengah */ eyeX: number;
  eyeW: number;
  eyeH: number;
  browY: number;
  noseY: number;
  mouthY: number;
};

export const HEADS: Record<'man' | 'woman' | 'child' | 'elder' | 'elderWoman' | 'baby', HeadShape> = {
  man: {jaw: 1, chin: 1.12, skull: 1.12, ear: 1, nose: 1, eyeX: 0.42, eyeW: 0.112, eyeH: 0.19, browY: 0.45, noseY: -0.25, mouthY: -0.57},
  woman: {jaw: 0.95, chin: 1.08, skull: 1.1, ear: 0.9, nose: 0.85, eyeX: 0.42, eyeW: 0.122, eyeH: 0.2, browY: 0.44, noseY: -0.25, mouthY: -0.56},
  child: {jaw: 1.02, chin: 0.98, skull: 1.16, ear: 0.95, nose: 0.75, eyeX: 0.43, eyeW: 0.132, eyeH: 0.21, browY: 0.44, noseY: -0.22, mouthY: -0.49},
  elder: {jaw: 0.99, chin: 1.14, skull: 1.1, ear: 1.15, nose: 1.25, eyeX: 0.42, eyeW: 0.102, eyeH: 0.165, browY: 0.43, noseY: -0.25, mouthY: -0.6},
  elderWoman: {jaw: 0.98, chin: 1.08, skull: 1.1, ear: 0.95, nose: 1.0, eyeX: 0.42, eyeW: 0.108, eyeH: 0.17, browY: 0.42, noseY: -0.25, mouthY: -0.57},
  baby: {jaw: 1.06, chin: 0.9, skull: 1.16, ear: 0.9, nose: 0.65, eyeX: 0.43, eyeW: 0.125, eyeH: 0.19, browY: 0.42, noseY: -0.2, mouthY: -0.43},
};

/** Tempurung + rahang + hidung (tanpa telinga). */
export const faceSDF = (h: HeadShape): SDF => {
  const skull = ell([0, 0.24, -0.12], [0.98, h.skull, 1.1], 2.25);
  const jaw = ell([0, -0.38, 0.05], [1.0 * h.jaw, h.chin - 0.38, 0.99], 2.35);
  const nose = ell([0, h.noseY, 1.075], [0.105 * h.nose, 0.085 * h.nose, 0.1 * h.nose]);
  return (x, y, z) => smin(smin(skull(x, y, z), jaw(x, y, z), 0.34), nose(x, y, z), 0.07);
};

export const earSDF = (h: HeadShape): SDF => {
  const s = h.ear;
  const c: V3 = [1.1, -0.38, -0.14];
  const outer = rotated(ell(c, [0.25 * s, 0.31 * s, 0.12 * s], 2.2), c, [0, 0.42, -0.12]);
  const inner = rotated(ell([1.15, -0.36, -0.02], [0.13 * s, 0.19 * s, 0.09 * s]), [1.15, -0.36, -0.02], [0, 0.42, -0.12]);
  const lobe = ell([1.05, -0.62 * s, -0.08], [0.1 * s, 0.1 * s, 0.08 * s]);
  const f: SDF = (x, y, z) => smin(smax(outer(x, y, z), -inner(x, y, z), 0.07), lobe(x, y, z), 0.12);
  return (x, y, z) => f(Math.abs(x), y, z);
};

export const headSDF = (h: HeadShape): SDF => {
  const f = faceSDF(h);
  const e = earSDF(h);
  return (x, y, z) => {
    const d = f(x, y, z);
    return Math.abs(x) > 0.6 ? smin(d, e(x, y, z), 0.09) : d;
  };
};

/** Permukaan muka sebagai z(x, y), supaya mata/mulut boleh dianimasi mengikut lengkung muka. */
export class FaceMap {
  private z: Float32Array;
  private n = 96;
  private lo: [number, number] = [-1.15, -1.3];
  private hi: [number, number] = [1.15, 1.25];
  constructor(f: SDF) {
    const n = this.n;
    this.z = new Float32Array(n * n);
    for (let j = 0; j < n; j++)
      for (let i = 0; i < n; i++) {
        const x = mix(this.lo[0], this.hi[0], i / (n - 1));
        const y = mix(this.lo[1], this.hi[1], j / (n - 1));
        const t = trace(f, [x, y, 2.2], [0, 0, -1], 3);
        this.z[j * n + i] = t < 0 ? 0 : 2.2 - t;
      }
  }
  depth(x: number, y: number): number {
    const n = this.n;
    const u = Math.max(0, Math.min(n - 1.001, ((x - this.lo[0]) / (this.hi[0] - this.lo[0])) * (n - 1)));
    const v = Math.max(0, Math.min(n - 1.001, ((y - this.lo[1]) / (this.hi[1] - this.lo[1])) * (n - 1)));
    const i = Math.floor(u), j = Math.floor(v);
    const a = u - i, b = v - j;
    const q = this.z;
    return mix(mix(q[j * n + i], q[j * n + i + 1], a), mix(q[(j + 1) * n + i], q[(j + 1) * n + i + 1], a), b);
  }
  normal(x: number, y: number): V3 {
    const e = 0.03;
    return norm([-(this.depth(x + e, y) - this.depth(x - e, y)) / (2 * e), -(this.depth(x, y + e) - this.depth(x, y - e)) / (2 * e), 1]);
  }
  at(x: number, y: number, off = 0): V3 {
    const z = this.depth(x, y);
    if (!off) return [x, y, z];
    const n = this.normal(x, y);
    return [x + n[0] * off, y + n[1] * off, z + n[2] * off];
  }
}

/** Jejaring kepala; warna bucu = bayang sentuhan (merah hangat, macam kulit sebenar) + rona pipi. */
export const buildHead = (h: HeadShape, occluder: SDF, blush = 0.55, ears = true): MeshData => {
  const f = ears ? headSDF(h) : faceSDF(h);
  const occ: SDF = (x, y, z) => Math.min(f(x, y, z), occluder(x, y, z));
  return surfaceNets(f, [-1.5, -1.4, -1.4], [1.5, 1.55, 1.35], 0.045, (p, n) => {
    const ao = occlusion(occ, p, n, 0.55);
    const c: V3 = [mix(0.74, 1, ao), mix(0.5, 1, ao), mix(0.42, 1, ao)];
    const ax = Math.abs(p[0]);
    // pipi
    const d2 = ((ax - 0.66) / 0.27) ** 2 + ((p[1] + 0.38) / 0.2) ** 2;
    const b = p[2] > 0.2 ? Math.exp(-d2) * blush : 0;
    // hujung hidung + telinga lebih merah sedikit
    const nz = Math.exp(-(((p[0] / 0.14) ** 2) + ((p[1] - h.noseY) / 0.12) ** 2)) * (p[2] > 0.9 ? 0.4 : 0);
    const ear = smooth(1.0, 1.25, ax) * 0.35;
    const r = Math.min(1, b + nz + ear);
    c[1] *= 1 - 0.2 * r;
    c[2] *= 1 - 0.24 * r;
    return c;
  });
};

export const neckSDF = (r: number): SDF => union(0.1, cone([0, -0.7, -0.14], [0, -1.75, -0.2], r, r * 1.08));
