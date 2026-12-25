// Tangan: SDF tapak + 5 jari dengan sendi. Setiap bentuk tangan (tunjuk, buka, genggam…) dibina sekali dan disimpan.
// Bingkai rujukan (tangan sebelah kanan penonton): pergelangan di asalan, jari ke -y, tapak ke +z, ibu jari ke +x.
import {cone, ell, MeshData, mix, occlusion, SDF, smin, surfaceNets, V3} from './geo';

export type HandPose = 'relax' | 'open' | 'point' | 'fist' | 'thumb' | 'hold' | 'flat' | 'half' | 'think';
type Curl = [number, number, number]; // darjah lenturan sendi
type Def = {f: [Curl, Curl, Curl, Curl]; spread: number; thumb: V3[]};
// tertib jari: kelingking, manis, hantu, telunjuk
const ALL = (c: Curl): Def['f'] => [c, c, c, c];
const T_REL: V3[] = [[0.17, -0.16, 0.05], [0.33, -0.34, 0.12], [0.34, -0.53, 0.17]];
const T_OPEN: V3[] = [[0.17, -0.16, 0.05], [0.38, -0.3, 0.08], [0.52, -0.46, 0.1]];
const T_FIST: V3[] = [[0.17, -0.16, 0.08], [0.24, -0.38, 0.23], [0.06, -0.5, 0.31]];
const POSES: Record<HandPose, Def> = {
  relax: {f: [[24, 26, 16], [20, 24, 14], [17, 22, 12], [13, 18, 10]], spread: 1.2, thumb: T_REL},
  half: {f: ALL([48, 50, 30]), spread: 1, thumb: T_REL},
  open: {f: ALL([3, 6, 4]), spread: 7, thumb: T_OPEN},
  flat: {f: ALL([6, 8, 5]), spread: 0.6, thumb: T_REL},
  point: {f: [[86, 98, 62], [86, 98, 62], [84, 98, 62], [2, 4, 3]], spread: 0, thumb: T_FIST},
  fist: {f: ALL([86, 98, 62]), spread: 0, thumb: T_FIST},
  thumb: {f: ALL([86, 98, 62]), spread: 0, thumb: [[0.15, -0.2, 0.05], [0.36, -0.26, 0.05], [0.6, -0.25, 0.03]]},
  think: {f: [[78, 92, 58], [76, 90, 56], [70, 86, 54], [16, 40, 26]], spread: 0, thumb: [[0.16, -0.18, 0.05], [0.37, -0.32, 0.1], [0.46, -0.52, 0.14]]},
  hold: {f: ALL([42, 52, 34]), spread: 0.5, thumb: [[0.17, -0.16, 0.08], [0.3, -0.34, 0.26], [0.18, -0.48, 0.4]]},
};
const BASE_X = [-0.178, -0.062, 0.058, 0.172];
const LEN = [0.33, 0.42, 0.455, 0.42];
const RAD = [0.071, 0.08, 0.083, 0.081];

export const buildHand = (pose: HandPose): MeshData => {
  const d = POSES[pose];
  const palm = ell([0, -0.33, 0], [0.255, 0.27, 0.13], 2.7);
  const wrist = cone([0, 0.12, 0], [0, -0.16, 0], 0.205, 0.2);
  const heel = ell([0.13, -0.24, 0.07], [0.13, 0.17, 0.1]);
  const fingers: SDF[] = d.f.map((c, i) => {
    let p: V3 = [BASE_X[i], -0.53 + (i === 0 ? 0.04 : i === 3 ? 0.012 : 0), 0.005];
    const sp = ((i - 1.5) * d.spread * Math.PI) / 180;
    let a = 0;
    const segs: SDF[] = [];
    let r = RAD[i];
    [0.44, 0.32, 0.24].forEach((q, k) => {
      a += (c[k] * Math.PI) / 180;
      const l = LEN[i] * q;
      const n: V3 = [p[0] + Math.sin(sp) * Math.cos(a) * l, p[1] - Math.cos(sp) * Math.cos(a) * l, p[2] + Math.sin(a) * l];
      const r2 = r * 0.955;
      segs.push(cone(p, n, r, r2));
      p = n;
      r = r2;
    });
    return (x, y, z) => smin(smin(segs[0](x, y, z), segs[1](x, y, z), 0.02), segs[2](x, y, z), 0.02);
  });
  const t = d.thumb;
  const th1 = cone(t[0], t[1], 0.105, 0.09), th2 = cone(t[1], t[2], 0.09, 0.076);
  const f: SDF = (x, y, z) => {
    let b = smin(palm(x, y, z), wrist(x, y, z), 0.12);
    b = smin(b, heel(x, y, z), 0.08);
    let g = fingers[0](x, y, z);
    for (let i = 1; i < 4; i++) g = smin(g, fingers[i](x, y, z), 0.014);
    b = smin(b, g, 0.05);
    return smin(b, smin(th1(x, y, z), th2(x, y, z), 0.03), 0.045);
  };
  return surfaceNets(f, [-0.5, -1.15, -0.3], [0.75, 0.2, 0.62], 0.032, (p, n) => {
    const ao = occlusion(f, p, n, 0.16);
    return [mix(0.72, 1, ao), mix(0.46, 1, ao), mix(0.38, 1, ao)];
  }, 0.008);
};
