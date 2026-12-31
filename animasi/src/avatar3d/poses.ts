// Pose (tangan, badan) dan mood (muka). Semua nombor boleh dicampur (lerp), jadi peralihan antara pose/mood licin.
import {FaceParams, NEUTRAL} from './face';
import {mix, mixV, V3} from './geo';
import {HandPose} from './hand';

/** Koordinat untuk lengan sebelah kanan penonton, pada saiz badan lelaki dewasa (x + = ke luar badan). */
export type Arm = {w: V3; dir: V3; palm: V3; pole: V3; hand: HandPose};
export type PoseDef = {R: Arm; L: Arm; lean: V3; head: V3};
/** Sudut kaki dalam radian: hip + = peha ke depan, knee + = betis ke belakang, foot 0 = tapak rata, 1 = ikut betis. */
export type Leg = {hip: number; knee: number; foot?: number; out?: number};
export type Legs = {R: Leg; L: Leg; /** lambungan di atas lantai */ hop?: number; /** anjakan tetap badan (jika tiada, kaki terendah menyentuh lantai) */ dy?: number};

const POLE: V3 = [0.55, -0.75, -0.6];
export const arm = (w: V3, dir: V3, palm: V3, hand: HandPose = 'relax', pole: V3 = POLE): Arm => ({w, dir, palm, pole, hand});
export const DOWN = arm([1.4, 3.82, 0.14], [0.02, -1, 0.12], [-1, 0, -0.12], 'relax', [0.6, 0, -1]);
export const HIP = arm([1.3, 4.72, 0.22], [-0.86, -0.42, 0.18], [-0.2, 0.25, -1], 'fist', [1, 0, -0.45]);
export const pose = (R: Arm, L: Arm = DOWN, lean: V3 = [0, 0, 0], head: V3 = [0, 0, 0]): PoseDef => ({R, L, lean, head});

export const POSES3D = {
  down: pose(DOWN),
  clasp: pose(arm([0.5, 4.72, 0.98], [-0.95, -0.12, 0.22], [-0.1, 0.25, -1], 'half'), arm([0.42, 4.6, 0.84], [-0.95, -0.05, 0.22], [-0.1, 0.25, -1], 'half')),
  point: pose(arm([1.5, 5.75, 0.98], [0.02, 1, 0.12], [-0.25, -0.1, 1], 'point', [0.7, -1, -0.25]), HIP, [0, -0.06, 0.02], [0, 0.04, -0.05]),
  wave: pose(arm([1.82, 6.3, 0.62], [0.16, 1, 0.08], [-0.1, 0, 1], 'open', [0.5, -1, -0.2]), DOWN, [0, 0, 0.03], [0, 0, -0.06]),
  chin: pose(arm([0.5, 6.12, 1.06], [-0.3, 1, 0.06], [-0.35, 0.05, -1], 'think', [0.75, -1, 0.15]), arm([-0.12, 4.95, 0.98], [-0.98, 0.12, 0.2], [0, 0.3, -1], 'half', [0.9, -0.7, 0]), [0.02, 0.05, 0], [0.04, -0.08, 0.1]),
  explain: pose(arm([1.62, 5.05, 1.0], [0.62, 0.3, 0.72], [-0.1, 0.94, 0.3], 'open'), arm([1.62, 5.05, 1.0], [0.62, 0.3, 0.72], [-0.1, 0.94, 0.3], 'open')),
  explain2: pose(arm([1.35, 5.25, 1.12], [0.2, 0.42, 0.9], [-0.3, 0.9, -0.2], 'open'), arm([1.25, 4.75, 1.0], [0.1, 0.15, 0.98], [-0.4, 0.9, 0], 'relax')),
  present: pose(arm([2.02, 5.55, 0.62], [0.88, 0.42, 0.28], [-0.32, 0.88, 0.32], 'open', [0.2, -1, -0.4]), HIP, [0, 0.08, -0.03], [0, 0.16, -0.05]),
  stop: pose(arm([1.18, 5.82, 1.42], [0.03, 1, 0.06], [0, -0.05, 1], 'flat', [0.8, -1, 0]), DOWN, [0, -0.08, 0], [0.02, 0, 0]),
  heart: pose(arm([0.56, 5.3, 0.98], [-0.92, 0.32, 0.12], [-0.12, 0, -1], 'flat', [0.9, -0.8, 0]), DOWN, [0, 0, 0], [0.05, 0, 0.06]),
  cheer: pose(arm([1.62, 7.6, 0.3], [0.05, 1, 0.05], [-0.2, 0, 1], 'fist', [1, -0.4, 0]), arm([1.62, 7.6, 0.3], [0.05, 1, 0.05], [-0.2, 0, 1], 'fist', [1, -0.4, 0]), [-0.03, 0, 0], [-0.06, 0, 0]),
  thumbs: pose(arm([1.35, 5.55, 1.15], [-0.62, 0.05, 0.75], [-0.75, 0.05, -0.62], 'thumb', [0.7, -1, -0.2]), HIP, [0, -0.05, 0], [0, 0, -0.08]),
  head: pose(arm([0.92, 6.85, 0.72], [-0.62, 0.78, 0.0], [-0.72, -0.55, -0.35], 'flat', [1, -0.5, 0.1]), DOWN, [0.07, 0, 0], [0.16, 0, 0.1]),
  headBoth: pose(arm([1.12, 6.8, 0.5], [-0.45, 0.88, -0.05], [-0.9, -0.42, -0.1], 'flat', [1, -0.4, 0.2]), arm([1.12, 6.8, 0.5], [-0.45, 0.88, -0.05], [-0.9, -0.42, -0.1], 'flat', [1, -0.4, 0.2]), [0.1, 0, 0], [0.2, 0, 0]),
  belly: pose(arm([0.6, 4.5, 0.98], [-0.96, -0.1, 0.1], [0, 0.1, -1], 'flat', [1, -0.3, -0.2]), arm([0.5, 4.85, 0.96], [-0.96, 0.05, 0.1], [0, 0.1, -1], 'flat', [1, -0.3, -0.2]), [0.12, 0, 0], [0.12, 0, 0.04]),
  cough: pose(arm([0.42, 6.12, 1.3], [-0.55, 0.8, 0.0], [-0.5, -0.3, -0.8], 'fist', [0.9, -0.8, 0]), DOWN, [0.1, 0, 0], [0.16, 0, 0]),
  chest: pose(arm([0.5, 5.35, 1.0], [-0.9, 0.35, 0.1], [-0.1, 0, -1], 'half', [0.9, -0.7, 0]), arm([0.4, 5.05, 1.0], [-0.95, 0.15, 0.1], [-0.1, 0, -1], 'flat', [0.9, -0.7, 0]), [0.1, 0, 0], [0.1, 0, 0.05]),
  phone: pose(arm([0.42, 5.05, 1.3], [-0.3, 0.72, 0.5], [-0.15, 0.6, -0.8], 'hold', [0.8, -0.8, -0.2]), arm([0.36, 5.0, 1.24], [-0.3, 0.72, 0.5], [-0.15, 0.6, -0.8], 'hold', [0.8, -0.8, -0.2]), [0.05, 0, 0], [0.24, 0, 0]),
  hips: pose(HIP, HIP),
  hug: pose(arm([0.72, 5.2, 0.9], [-0.94, 0.2, 0.12], [0, 0, -1], 'flat', [1, -0.4, 0]), arm([0.62, 4.85, 0.94], [-0.94, 0.1, 0.12], [0, 0, -1], 'flat', [1, -0.4, 0]), [0.05, 0, 0], [0.12, 0, 0]),
  /** tangan terletak di bahu orang di sebelah (kanan penonton) */
  shoulder: pose(arm([1.95, 5.1, 0.45], [0.85, -0.35, 0.2], [-0.3, -0.92, 0.1], 'flat', [0.1, -1, -0.5]), DOWN, [0, 0.05, -0.06], [0.06, 0.2, -0.05]),
  /** tangan di bahu kanak-kanak yang berdiri di sebelah */
  childShoulder: pose(arm([1.72, 4.5, 0.42], [0.72, -0.62, 0.22], [-0.45, -0.85, 0.1], 'flat', [0.3, -0.4, -1]), DOWN, [0, 0.04, -0.05], [0.12, 0.28, -0.06]),
  /** penumbuk azam di depan bahu */
  azam: pose(arm([1.2, 6.0, 1.1], [-0.08, 1, 0.05], [-0.75, 0, 0.65], 'fist', [0.8, -1, -0.1]), HIP, [0, -0.04, 0], [-0.02, 0, 0.03]),
  /** memegang sesuatu di mulut (vape, gelas) */
  sip: pose(arm([0.74, 6.52, 1.66], [-0.62, 0.78, -0.05], [-0.45, 0.05, -0.9], 'hold', [0.85, -1, 0]), DOWN, [0, 0, 0], [0.02, 0, 0]),
  /** memegang gelas/objek di depan dada */
  offer: pose(arm([1.02, 5.3, 1.45], [-0.35, 0.72, 0.5], [-0.75, 0.1, -0.6], 'hold', [0.8, -1, 0]), DOWN, [0, 0, 0], [0, 0, 0]),
  /** mengacau periuk */
  stir: pose(arm([0.72, 5.7, 1.75], [-0.45, 0.1, 0.9], [-0.7, 0.1, -0.7], 'hold', [0.9, -0.8, 0]), arm([1.35, 4.55, 1.0], [-0.1, -0.1, 1], [-0.2, -1, 0], 'relax'), [0.05, 0, 0], [0.12, 0, 0]),
  /** menjinjing beg */
  carry: pose(arm([1.42, 3.95, 0.3], [0, -1, 0.05], [-1, 0, 0], 'fist', [0.6, 0, -1]), DOWN),
  /** memeluk orang di sebelah (kanan penonton): satu tangan di belakang, satu di lengan */
  sideHug: pose(arm([2.3, 5.3, -0.45], [0.9, -0.1, -0.05], [0, 0, 1], 'flat', [0.2, -1, -0.6]), arm([-0.72, 4.95, 1.12], [-0.95, 0.2, 0.05], [0, 0, -1], 'flat', [0.9, -0.6, 0.2]), [0, 0.04, -0.07], [0.04, 0.12, -0.13]),
  /** kanak-kanak memeluk pinggang orang di depannya */
  hugFront: pose(arm([0.85, 5.35, 1.75], [-0.5, 0.1, 0.85], [-0.85, 0, -0.5], 'flat', [1, -0.4, 0]), arm([0.75, 5.0, 1.7], [-0.5, 0.05, 0.85], [-0.85, 0, -0.5], 'flat', [1, -0.4, 0]), [0.1, 0, 0], [0.1, 0, 0.1]),
  /** membelek senarai / papan klip di depan dada */
  read: pose(arm([0.8, 5.35, 1.55], [-0.55, 0.45, 0.35], [-0.2, 0.1, -1], 'point', [0.9, -0.8, 0]), arm([0.62, 4.85, 1.25], [-0.35, 0.2, 0.9], [-0.3, 0.9, 0], 'hold', [0.8, -0.8, -0.2]), [0.03, 0, 0], [0.16, -0.04, 0]),
  /** tapak tangan diangkat ke depan muka/kamera (hati di tapak tangan) */
  showPalm: pose(arm([1.35, 6.35, 1.25], [0.08, 1, 0.02], [-0.05, 0, 1], 'open', [0.7, -1, -0.1]), DOWN, [0, -0.04, 0], [0, 0, -0.06]),
  /** kanak-kanak menutup kedua-dua telinga */
  ears: pose(arm([1.98, 7.75, 0.3], [-0.42, 0.9, -0.05], [-0.95, -0.25, 0], 'flat', [1, -0.7, 0.1]), arm([1.98, 7.75, 0.3], [-0.42, 0.9, -0.05], [-0.95, -0.25, 0], 'flat', [1, -0.7, 0.1]), [0.06, 0, 0], [0.12, 0, 0]),
  /** menggosok kedua-dua mata */
  rubEyes: pose(arm([0.92, 7.92, 1.6], [-0.34, 0.9, -0.2], [-0.3, -0.15, -0.95], 'fist', [1, -0.7, 0.1]), arm([0.92, 7.92, 1.6], [-0.34, 0.9, -0.2], [-0.3, -0.15, -0.95], 'fist', [1, -0.7, 0.1]), [0.05, 0, 0], [0.1, 0, 0]),
  /** angkat tangan di kelas */
  raise: pose(arm([2.35, 8.9, 0.3], [0.22, 1, 0.05], [-0.15, 0, 1], 'open', [1, -0.4, 0]), arm([0.55, 4.7, 0.98], [-0.95, -0.08, 0.2], [0, 0.3, -1], 'half'), [-0.02, 0, -0.05], [-0.05, 0, 0.04]),
  /** memegang penutup sebelah mata */
  coverEye: pose(arm([0.94, 7.72, 1.78], [-0.2, 0.98, 0.0], [-0.55, 0, -0.83], 'hold', [0.9, -0.9, 0]), DOWN, [0, 0, 0], [0, 0, 0.04]),
  /** menumbuk ke depan */
  punch: pose(arm([0.72, 5.55, 2.05], [-0.12, 0.08, 1], [-0.95, 0.1, 0], 'fist', [0.9, -0.7, 0]), arm([1.15, 5.5, 1.1], [-0.35, 0.65, 0.65], [-0.8, 0, -0.5], 'fist', [0.8, -1, 0]), [0.08, -0.14, 0], [0.04, 0.05, 0]),
  /** mendukung bayi di dada */
  cradle: pose(arm([0.84, 5.2, 1.36], [-0.88, 0.14, 0.4], [-0.05, 0.92, -0.38], 'half', [1, -0.6, -0.1]), arm([1.0, 5.62, 1.3], [-0.8, 0.24, 0.42], [-0.05, 0.9, -0.42], 'half', [1, -0.6, -0.1]), [0.02, 0, 0], [0.16, 0, 0.08]),
  /** menghulur sesuatu ke depan dengan dua tangan */
  give: pose(arm([0.62, 5.15, 1.75], [-0.2, 0.25, 0.94], [-0.45, 0.85, 0], 'hold', [0.9, -0.9, 0]), arm([0.62, 5.05, 1.7], [-0.2, 0.2, 0.95], [-0.45, 0.88, 0], 'hold', [0.9, -0.9, 0]), [0.04, 0, 0], [-0.02, 0, 0.04]),
  /** menyerah / tidak tahu */
  shrug: pose(arm([1.75, 5.35, 0.7], [0.72, 0.45, 0.35], [-0.1, 0.92, 0.35], 'open', [0.3, -1, -0.4]), arm([1.75, 5.35, 0.7], [0.72, 0.45, 0.35], [-0.1, 0.92, 0.35], 'open', [0.3, -1, -0.4]), [0, 0, 0], [0.02, 0, 0.12]),
} satisfies Record<string, PoseDef>;
export type Pose3D = keyof typeof POSES3D;

const mixArm = (a: Arm, b: Arm, t: number): Arm => ({w: mixV(a.w, b.w, t), dir: mixV(a.dir, b.dir, t), palm: mixV(a.palm, b.palm, t), pole: mixV(a.pole, b.pole, t), hand: t < 0.5 ? a.hand : b.hand});
export const mixPose = (a: PoseDef, b: PoseDef, t: number): PoseDef =>
  t === 0 ? a : t === 1 ? b : {R: mixArm(a.R, b.R, t), L: mixArm(a.L, b.L, t), lean: mixV(a.lean, b.lean, t), head: mixV(a.head, b.head, t)};
export const mirrorPose = (p: PoseDef): PoseDef => ({R: p.L, L: p.R, lean: [p.lean[0], -p.lean[1], -p.lean[2]], head: [p.head[0], -p.head[1], -p.head[2]]});

/* ---------- mood ---------- */
export type MoodDef = {face: FaceParams; head: V3; lean: V3};
const M = (face: Partial<FaceParams>, head: V3 = [0, 0, 0], lean: V3 = [0, 0, 0]): MoodDef => ({face: {...NEUTRAL, ...face}, head, lean});
export const MOODS3D = {
  neutral: M({}),
  happy: M({mU: 0.035, mL: 0.2, mC: 0.12, mW: 0.31, smile: 1, squint: 0.12, browY: 0.03}, [-0.03, 0, 0.03]),
  joy: M({open: [0, 0], arc: 1, mU: 0.04, mL: 0.24, mC: 0.12, mW: 0.32, smile: 1, browY: 0.06}, [-0.06, 0, 0.05]),
  smile: M({mC: 0.12, mW: 0.3, smile: 0.8, squint: 0.06, browY: 0.02}, [0, 0, 0.04]),
  sad: M({browTilt: 1, lidTilt: 0.45, mC: -0.085, mW: 0.2, smile: 0, gaze: [0, -0.02]}, [0.13, 0, 0.05], [0.04, 0, 0]),
  cry: M({open: [0.0, 0.0], arc: -0.8, browTilt: 1.1, mU: 0.02, mL: 0.13, mC: -0.09, mW: 0.22, smile: 0}, [0.16, 0, 0.04], [0.06, 0, 0]),
  worried: M({browTilt: 0.8, browY: 0.03, mC: -0.05, mW: 0.17, smile: 0}, [0.04, 0, 0.05]),
  tired: M({lid: 0.36, browTilt: 0.4, browY: -0.03, mC: -0.03, mW: 0.18, smile: 0}, [0.12, 0, 0.1], [0.06, 0, 0]),
  angry: M({browTilt: -0.95, browY: -0.05, browArch: 0.4, lidTilt: -0.6, mC: -0.06, mW: 0.21, smile: 0}, [0.04, 0, 0]),
  /** menjerit marah: mulut terbuka luas */
  shout: M({open: [0.92, 0.92], browTilt: -1, browY: -0.05, browArch: 0.4, lidTilt: -0.5, mU: 0.07, mL: 0.25, mC: -0.07, mW: 0.27, smile: 0}, [-0.07, 0, 0], [0.05, 0, 0]),
  shock: M({open: [1.2, 1.2], browY: 0.11, mU: 0.1, mL: 0.14, mW: 0.115, round: 1, mC: 0, smile: 0}, [-0.05, 0, 0]),
  curious: M({browAsym: 0.09, browY: 0.02, mC: 0.025, mW: 0.17, smile: 0, gaze: [0.03, 0.02]}, [0, 0.06, 0.1]),
  'fake-smile': M({browTilt: 0.55, lid: 0.12, mC: 0.1, mW: 0.27, smile: 0.4}, [0.05, 0, 0.05]),
  calm: M({open: [0, 0], arc: -1, mC: 0.1, mW: 0.27, smile: 0.6}, [0.04, 0, 0.03]),
  pain: M({open: [0, 0], arc: 0.35, browTilt: 0.7, browY: -0.06, mU: 0.02, mL: 0.06, mC: -0.05, mW: 0.24, smile: 0}, [0.12, 0, 0.06], [0.06, 0, 0]),
  /** mengecilkan mata untuk nampak jauh */
  squint: M({open: [0.4, 0.4], squint: 0.5, browTilt: 0.12, browY: -0.085, browArch: 0.2, mU: 0.01, mL: 0.03, mC: -0.02, mW: 0.17, smile: 0}, [-0.02, 0, 0.05], [0.08, 0, 0]),
  serious: M({browTilt: -0.3, browY: -0.02, mC: -0.01, mW: 0.21, smile: 0}, [0.03, 0, 0]),
} satisfies Record<string, MoodDef>;
export type Mood3D = keyof typeof MOODS3D;

export const mixFace = (a: FaceParams, b: FaceParams, t: number): FaceParams => {
  if (t === 0) return a;
  if (t === 1) return b;
  const o = {} as Record<string, unknown>;
  for (const k of Object.keys(a) as (keyof FaceParams)[]) {
    const x = a[k], y = b[k];
    o[k] = Array.isArray(x) ? x.map((v, i) => mix(v, (y as number[])[i], t)) : mix(x as number, y as number, t);
  }
  return o as unknown as FaceParams;
};
export const mixMood = (a: MoodDef, b: MoodDef, t: number): MoodDef => ({face: mixFace(a.face, b.face, t), head: mixV(a.head, b.head, t), lean: mixV(a.lean, b.lean, t)});

/* ---------- berlari / berjalan (fasa dalam radian; satu kitar = 2π = dua langkah) ---------- */
export const runLegs = (ph: number, k = 1): Legs => {
  const leg = (p: number): Leg => ({hip: k * (0.32 + 0.82 * Math.sin(p)), knee: k * (0.28 + 1.35 * Math.max(0, Math.cos(p)) ** 1.3), foot: 0.75});
  return {R: leg(ph), L: leg(ph + Math.PI), hop: 0.16 * k * Math.abs(Math.sin(ph))};
};
export const walkLegs = (ph: number, k = 1): Legs => {
  const leg = (p: number): Leg => ({hip: k * 0.42 * Math.sin(p), knee: k * (0.06 + 0.55 * Math.max(0, Math.cos(p))), foot: 0.6});
  return {R: leg(ph), L: leg(ph + Math.PI)};
};
export const runPose = (ph: number): PoseDef => {
  const a = (s: number): Arm => arm([1.12 - 0.18 * Math.max(0, s), 5.02 + 0.62 * Math.max(0, s) + 0.1 * s, 0.3 + 0.95 * s], [-0.2, 0.3 + 0.5 * s, 0.95], [-1, 0, -0.05], 'fist', [0.5, -0.3, -1]);
  const s = Math.sin(ph);
  return {R: a(-s), L: a(s), lean: [0.13, 0.1 * s, 0], head: [-0.08, -0.05 * s, 0]};
};
