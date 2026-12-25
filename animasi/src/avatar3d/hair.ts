// Rambut: "topi" asas + berpuluh jambak yang disapu di atas kulit kepala (gaya arca, macam helaian watak).
// Setiap jambak ditakrif dengan titik [azimut°, elevasi°, tinggi]: azimut 0 = depan, 90 = kanan penonton, 180 = belakang.
import {catmull, clamp01, MeshData, mergeMesh, mix, norm, SDF, smooth, sub, surfaceNets, sweep, trace, V3} from './geo';
import {faceSDF, HeadShape} from './head';

export type Lock = {p: [number, number, number][]; w: number; t?: number; blunt?: number; root?: number};
const CEN: V3 = [0, 0.18, -0.14];
const D = Math.PI / 180;

export class Scalp {
  private cache = new Map<number, number>();
  constructor(private f: SDF) {}
  dir(az: number, el: number): V3 {
    return [Math.sin(az * D) * Math.cos(el * D), Math.sin(el * D), Math.cos(az * D) * Math.cos(el * D)];
  }
  at(az: number, el: number, h: number): V3 {
    const key = Math.round(az * 4) * 2000 + Math.round(el * 4);
    let r = this.cache.get(key);
    const d = this.dir(az, el);
    if (r === undefined) {
      // jarak pusat -> permukaan: jejak dari luar ke dalam
      const o: V3 = [CEN[0] + d[0] * 3, CEN[1] + d[1] * 3, CEN[2] + d[2] * 3];
      const t = trace(this.f, o, [-d[0], -d[1], -d[2]], 3.2);
      r = t < 0 ? 1 : 3 - t;
      this.cache.set(key, r);
    }
    return [CEN[0] + d[0] * (r + h), CEN[1] + d[1] * (r + h), CEN[2] + d[2] * (r + h)];
  }
}

const lockMesh = (s: Scalp, l: Lock, shade = 1): MeshData => {
  const ctl = l.p.map(([a, e, h]) => s.at(a, e, h));
  const n = 15;
  const pts = catmull(ctl, n);
  const up = pts.map((p) => norm(sub(p, CEN)));
  const t0 = l.t ?? l.w * 0.52;
  const blunt = l.blunt ?? 2.1;
  const root = l.root ?? 0.55;
  return sweep(pts, {
    segs: 10,
    up,
    under: 0.5,
    size: (t) => {
      const k = Math.pow(Math.max(0, 1 - Math.pow(t, blunt)), 0.72) * mix(root, 1, smooth(0, 0.3, t));
      return [Math.max(0.004, l.w * k), Math.max(0.004, t0 * k)];
    },
    // pangkal & bahagian bawah lebih gelap, hujung lebih cerah
    color: (t, a) => {
      const v = shade * mix(0.5, 1, smooth(0, 0.45, t)) * mix(0.45, 1, clamp01(Math.sin(a) * 0.75 + 0.45));
      return [v, v, v];
    },
  });
};

/** Garis rambut: elevasi minimum (°) bagi setiap azimut |az| 0..180. */
export type Hairline = [number, number][];
const lineAt = (l: Hairline, az: number) => {
  const a = Math.min(180, Math.abs(az));
  for (let i = 1; i < l.length; i++)
    if (a <= l[i][0]) {
      const t = (a - l[i - 1][0]) / (l[i][0] - l[i - 1][0]);
      return mix(l[i - 1][1], l[i][1], t * t * (3 - 2 * t));
    }
  return l[l.length - 1][1];
};
export const HAIRLINE_MALE: Hairline = [[0, 45], [26, 46], [42, 42], [54, 29], [60, 10], [65, -10], [71, -25], [76, -25], [81, -12], [90, -5], [101, -6], [110, -18], [119, -36], [132, -43], [180, -45]];

/** Topi asas supaya tiada kulit kepala kelihatan di celah jambak: tebal di kawasan berambut, tenggelam di bawah kulit di luarnya. */
export const capSDF = (h: HeadShape, thick: number, line: Hairline): SDF => {
  const f = faceSDF(h);
  return (x, y, z) => {
    const d = f(x, y, z);
    if (d > 0.5) return d - thick;
    const dx = x - CEN[0], dy = y - CEN[1], dz = z - CEN[2];
    const el = Math.atan2(dy, Math.hypot(dx, dz)) / D;
    const az = Math.atan2(dx, dz) / D;
    return d - mix(-0.09, thick, smooth(-5, 9, el - lineAt(line, az)));
  };
};

const jitter = (i: number, s: number) => {
  const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453;
  return (v - Math.floor(v)) * 2 - 1;
};

export type HairStyle = 'side-part' | 'short' | 'short-grey' | 'boy' | 'girl' | 'baby';

const sidePart = (): Lock[] => {
  const L: Lock[] = [];
  // Belakang & sisi: baris bertindih dari tengkuk ke ubun-ubun
  const rows: [number, number, number, number, number, number][] = [
    // el, bil, az mula, az akhir, lebar, tinggi
    [-20, 9, 112, 248, 0.2, 0.1],
    [-4, 10, 104, 256, 0.21, 0.14],
    [14, 11, 98, 262, 0.22, 0.18],
    [32, 11, 92, 268, 0.23, 0.22],
    [50, 9, 90, 270, 0.25, 0.26],
    [66, 7, 90, 270, 0.27, 0.29],
  ];
  rows.forEach(([el, n, a0, a1, w, h], r) => {
    for (let i = 0; i < n; i++) {
      const az = mix(a0, a1, (i + (r % 2 ? 0.5 : 0)) / (n - (r % 2 ? 0 : 1))) + jitter(i, r) * 3;
      if (az > a1 + 2) continue;
      const lean = (180 - az) * 0.05 + jitter(i, r + 9) * 4;
      L.push({p: [[az - lean, el + 17, h * 0.3], [az, el + 5, h * 0.92], [az + lean * 0.4, el - 11, h * 1.18], [az + lean, el - (r ? 27 : 20) + jitter(i, r + 3) * 3, r ? h * 1.02 + 0.02 : 0.01]], w, t: 0.1, blunt: 1.75});
    }
  });
  // Sisi kiri penonton: menyapu ke belakang
  for (const [el, h, w] of [[2, 0.12, 0.17], [16, 0.17, 0.2], [30, 0.22, 0.22], [44, 0.27, 0.24]] as [number, number, number][])
    L.push({p: [[-62, el + 7, h * 0.5], [-76, el + 5, h], [-94, el - 2, h * 1.05], [-114, el - 14, h * 0.75]], w, t: 0.11});
  // Jambang
  for (const q of [-1, 1]) L.push({p: [[70 * q, 12, 0.04], [71 * q, 0, 0.07], [72.5 * q, -13, 0.06], [73.5 * q, -26, 0.0]], w: 0.12, t: 0.07, blunt: 3});
  // Pelipis kiri penonton: dari garis rambut ke belakang
  L.push({p: [[-52, 32, -0.05], [-63, 29, 0.13], [-79, 17, 0.17], [-97, 2, 0.12]], w: 0.19, t: 0.11});
  L.push({p: [[-37, 42, -0.05], [-49, 41, 0.17], [-66, 31, 0.23], [-83, 16, 0.18], [-98, 0, 0.1]], w: 0.21, t: 0.12});
  // Dari belahan turun ke telinga kanan penonton
  L.push({p: [[36, 45, -0.05], [47, 49, 0.15], [61, 39, 0.23], [73, 21, 0.2], [82, 3, 0.11]], w: 0.2, t: 0.12});
  L.push({p: [[40, 53, -0.03], [55, 55, 0.22], [73, 43, 0.28], [88, 23, 0.24], [99, 1, 0.15]], w: 0.22, t: 0.13});
  L.push({p: [[48, 61, 0.0], [69, 61, 0.26], [90, 47, 0.3], [104, 25, 0.26], [114, 3, 0.17]], w: 0.24, t: 0.13});
  L.push({p: [[62, 68, 0.02], [92, 68, 0.29], [112, 52, 0.31], [124, 30, 0.26], [131, 8, 0.18]], w: 0.25, t: 0.13});
  // Atas & jambul: dari belahan melengkung ke kiri dan ke belakang
  L.push({p: [[100, 72, 0.05], [150, 78, 0.31], [172, 62, 0.33], [182, 42, 0.24]], w: 0.27, t: 0.13});
  L.push({p: [[70, 72, 0.02], [160, 86, 0.38], [-150, 70, 0.4], [-148, 48, 0.28]], w: 0.29, t: 0.14});
  L.push({p: [[50, 66, 0.0], [62, 82, 0.4], [-116, 82, 0.46], [-122, 64, 0.4], [-130, 44, 0.26]], w: 0.29, t: 0.15});
  L.push({p: [[40, 60, -0.02], [25, 77, 0.4], [-52, 80, 0.5], [-90, 66, 0.44], [-109, 49, 0.31], [-120, 31, 0.17]], w: 0.28, t: 0.16});
  L.push({p: [[35, 55, -0.04], [17, 69, 0.38], [-28, 73, 0.5], [-67, 61, 0.45], [-93, 44, 0.31], [-109, 25, 0.16]], w: 0.28, t: 0.16});
  L.push({p: [[33, 50, -0.05], [15, 61, 0.34], [-20, 64, 0.46], [-54, 53, 0.41], [-80, 38, 0.29], [-98, 20, 0.14]], w: 0.27, t: 0.16});
  L.push({p: [[32, 46, -0.05], [17, 53, 0.24], [-14, 54, 0.34], [-44, 44, 0.32], [-67, 29, 0.22], [-84, 12, 0.1]], w: 0.24, t: 0.15});
  L.push({p: [[29, 45, -0.06], [16, 48, 0.12], [-10, 48, 0.2], [-36, 41, 0.2], [-57, 28, 0.14], [-72, 12, 0.06]], w: 0.19, t: 0.12});
  return L;
};

/** Baris belakang & sisi yang dikongsi semua gaya pendek. */
const backRows = (k: number, low = -20): Lock[] => {
  const L: Lock[] = [];
  const rows: [number, number, number, number, number, number][] = [
    [low, 9, 112, 248, 0.2, 0.1], [low + 17, 10, 104, 256, 0.21, 0.13], [low + 35, 11, 96, 264, 0.22, 0.16], [low + 53, 10, 92, 268, 0.23, 0.18], [low + 72, 8, 90, 270, 0.25, 0.2],
  ];
  rows.forEach(([el, n, a0, a1, w, h0], r) => {
    const h = h0 * k;
    for (let i = 0; i < n; i++) {
      const az = mix(a0, a1, (i + (r % 2 ? 0.5 : 0)) / (n - (r % 2 ? 0 : 1))) + jitter(i, r) * 3;
      if (az > a1 + 2) continue;
      const lean = (180 - az) * 0.05 + jitter(i, r + 9) * 4;
      L.push({p: [[az - lean, el + 17, h * 0.3], [az, el + 5, h * 0.92], [az + lean * 0.4, el - 11, h * 1.18], [az + lean, el - (r ? 27 : 20) + jitter(i, r + 3) * 3, r ? h * 1.02 + 0.02 : 0.01]], w, t: 0.1, blunt: 1.75});
    }
  });
  return L;
};
const sideburns = (w = 0.12): Lock[] => [-1, 1].map((q) => ({p: [[70 * q, 12, 0.04], [71 * q, 0, 0.07], [72.5 * q, -13, 0.06], [73.5 * q, -26, 0.0]], w, t: 0.07, blunt: 3}) as Lock);

/** Lelaki dewasa: pendek, disikat ke tepi dengan isi rendah. */
const shortMan = (k = 1): Lock[] => {
  const L = [...backRows(0.85), ...sideburns()];
  for (const s of [-1, 1]) {
    L.push({p: [[52 * s, 33, -0.05], [63 * s, 29, 0.09], [79 * s, 17, 0.12], [97 * s, 2, 0.09]], w: 0.19, t: 0.1});
    L.push({p: [[44 * s, 42, -0.04], [58 * s, 42, 0.13], [76 * s, 31, 0.16], [96 * s, 14, 0.12]], w: 0.2, t: 0.1});
    L.push({p: [[52 * s, 56, 0.03], [72 * s, 54, 0.17], [92 * s, 40, 0.18], [108 * s, 20, 0.13]], w: 0.22, t: 0.11});
  }
  // atas: helai pendek menyerong ke satu sisi, dari depan ke belakang, merendah ke ubun-ubun
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 6; i++) {
      const az = mix(-46, 40, i / 5) + (r % 2 ? 7 : 0) + jitter(i, r) * 4;
      const el = 46 + r * 12;
      L.push({p: [[az, el, r ? 0.06 : -0.05], [az - 7, Math.min(80, el + 9), (0.2 - r * 0.012) * k], [az - 18, Math.min(81, el + 17), (0.22 - r * 0.015) * k], [az - 34 - r * 6, Math.min(80, el + 20), 0.15 * k]], w: 0.2, t: 0.11, blunt: 2.2});
    }
  L.push({p: [[70, 66, 0.08], [100, 80, 0.2], [168, 78, 0.2], [186, 56, 0.17]], w: 0.3, t: 0.1});
  L.push({p: [[-70, 66, 0.08], [-110, 80, 0.19], [-168, 74, 0.2], [-178, 52, 0.17]], w: 0.3, t: 0.1});
  L.push({p: [[0, 78, 0.12], [30, 86, 0.2], [170, 82, 0.2], [180, 62, 0.18]], w: 0.3, t: 0.1});
  return L;
};

/** Datuk: rambut kelabu nipis, dahi tinggi, disikat ke belakang. */
const elderMan = (): Lock[] => {
  const L = [...backRows(0.8), ...sideburns(0.13)];
  for (const s of [-1, 1]) {
    L.push({p: [[56 * s, 32, -0.05], [68 * s, 28, 0.08], [84 * s, 16, 0.12], [100 * s, 2, 0.09]], w: 0.2, t: 0.1});
    L.push({p: [[46 * s, 47, -0.05], [60 * s, 48, 0.1], [82 * s, 38, 0.15], [102 * s, 20, 0.12]], w: 0.22, t: 0.1});
  }
  for (let i = 0; i < 7; i++) {
    const az = mix(-42, 42, i / 6);
    L.push({p: [[az, 57, -0.05], [az * 1.1, 67, 0.12], [az * 1.6, 79, 0.16], [az * 3 + 180 * Math.sign(az || 1) * 0.35, 78, 0.12]], w: 0.2, t: 0.1});
  }
  L.push({p: [[90, 74, 0.05], [150, 82, 0.17], [180, 66, 0.2], [184, 46, 0.16]], w: 0.3, t: 0.11});
  L.push({p: [[-90, 74, 0.05], [-150, 80, 0.17], [-160, 62, 0.2], [-160, 42, 0.16]], w: 0.3, t: 0.11});
  return L;
};

/** Budak lelaki: rambut lembut jatuh ke dahi. */
const boy = (): Lock[] => {
  const L = [...backRows(1.05, -18), ...sideburns(0.11)];
  for (const s of [-1, 1]) {
    L.push({p: [[60 * s, 66, 0.12], [68 * s, 46, 0.22], [76 * s, 24, 0.2], [80 * s, 2, 0.09]], w: 0.24, t: 0.12});
    L.push({p: [[80 * s, 64, 0.14], [90 * s, 44, 0.23], [97 * s, 22, 0.21], [101 * s, 2, 0.13]], w: 0.24, t: 0.12});
    L.push({p: [[52 * s, 60, 0.12], [58 * s, 42, 0.2], [64 * s, 24, 0.15], [67 * s, 8, 0.05]], w: 0.18, t: 0.1});
  }
  for (let i = 0; i < 8; i++) {
    const az = mix(-50, 50, i / 7);
    L.push({p: [[az * 0.7 + 14, 82, 0.2], [az * 0.92 + 9, 64, 0.33], [az + 3, 47, 0.29], [az - 5 + jitter(i, 2) * 3, 31 + jitter(i, 4) * 3 + Math.abs(az) * 0.04, 0.11]], w: 0.21, t: 0.13, blunt: 1.9});
  }
  for (let i = 0; i < 5; i++) {
    const az = mix(-36, 40, i / 4);
    L.push({p: [[az * 0.5 + 60, 86, 0.24], [az * 0.8 + 12, 74, 0.38], [az + 4, 58, 0.36], [az - 6, 43, 0.23]], w: 0.22, t: 0.13, blunt: 1.9});
  }
  L.push({p: [[80, 78, 0.18], [130, 82, 0.28], [172, 66, 0.28], [180, 46, 0.2]], w: 0.3, t: 0.13});
  L.push({p: [[-80, 78, 0.18], [-140, 80, 0.28], [-160, 62, 0.28], [-164, 42, 0.2]], w: 0.3, t: 0.13});
  return L;
};

/** Budak perempuan: berponi, dua ekor kuda di sisi. */
const girl = (): Lock[] => {
  const L = [...backRows(0.8, -14), ...sideburns(0.1)];
  for (const s of [-1, 1]) {
    L.push({p: [[22 * s, 72, 0.08], [46 * s, 56, 0.2], [70 * s, 34, 0.18], [94 * s, 8, 0.12]], w: 0.24, t: 0.11});
    L.push({p: [[48 * s, 74, 0.08], [76 * s, 58, 0.2], [92 * s, 34, 0.18], [100 * s, 8, 0.12]], w: 0.25, t: 0.11});
    L.push({p: [[56 * s, 40, 0.08], [64 * s, 22, 0.12], [70 * s, 2, 0.1], [73 * s, -20, 0.02]], w: 0.13, t: 0.08});
    // ekor kuda
    for (let i = 0; i < 6; i++) {
      const o = (i - 2.5) * 5;
      L.push({p: [[101 * s, 10, 0.1], [(100 + o) * s, 12 + (i % 2) * 7, 0.5], [(100 + o * 1.5) * s, -6 + (i % 3) * 3, 0.72], [(101 + o * 1.4) * s, -32 - (i % 2) * 5, 0.52]], w: 0.19, t: 0.15, blunt: 2.4, root: 0.5});
    }
  }
  for (let i = 0; i < 8; i++) {
    const az = mix(-48, 48, i / 7);
    L.push({p: [[az * 0.6, 74, 0.1], [az * 0.9, 58, 0.22], [az, 42, 0.2], [az * 1.04, 27 + Math.abs(az) * 0.05, 0.08]], w: 0.2, t: 0.11, blunt: 2.8});
  }
  L.push({p: [[60, 80, 0.1], [120, 80, 0.2], [160, 62, 0.2], [170, 42, 0.16]], w: 0.3, t: 0.12});
  L.push({p: [[-60, 80, 0.1], [-120, 80, 0.2], [-160, 62, 0.2], [-170, 42, 0.16]], w: 0.3, t: 0.12});
  return L;
};

const baby = (): Lock[] => {
  const L: Lock[] = [];
  for (let i = 0; i < 7; i++) {
    const az = mix(-40, 40, i / 6);
    L.push({p: [[az + 30, 82, 0.04], [az + 12, 70, 0.14], [az, 58, 0.12], [az - 8, 47, 0.03]], w: 0.13, t: 0.07});
  }
  return L;
};

const HAIRLINE_ELDER: Hairline = [[0, 58], [28, 57], [46, 47], [58, 28], [63, 8], [67, -10], [72, -25], [76, -25], [81, -12], [90, -5], [101, -6], [110, -18], [119, -36], [132, -43], [180, -45]];

export const buildHair = (style: HairStyle, h: HeadShape): {cap: MeshData; locks: MeshData; occluder: SDF} => {
  const s = new Scalp(faceSDF(h));
  const L = {'side-part': sidePart, short: shortMan, 'short-grey': elderMan, boy, girl, baby}[style]();
  const capF = capSDF(h, style === 'baby' ? 0.025 : 0.1, style === 'short-grey' ? HAIRLINE_ELDER : HAIRLINE_MALE);
  const cap = surfaceNets(capF, [-1.3, -1.1, -1.5], [1.3, 1.6, 1.2], 0.044, () => [0.75, 0.75, 0.75]);
  const locks = mergeMesh(L.map((l, i) => lockMesh(s, l, 1 + jitter(i, 5) * 0.08)));
  return {cap, locks, occluder: capF};
};
