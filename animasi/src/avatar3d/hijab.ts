// Tudung: serkup (ikut kepala) + labuh di dada (ikut badan), dengan lipatan kain.
import {BodyShape, torsoSDF} from './body';
import {cone, ell, MeshData, mix, occlusion, SDF, smax, smin, smooth, surfaceNets, V3} from './geo';
import {faceSDF, HeadShape} from './head';

/** Serkup di ruang kepala. */
export const hoodSDF = (h: HeadShape): SDF => {
  const f = faceSDF(h);
  const bun = ell([0, 0.12, -0.92], [0.66, 0.62, 0.52]);
  const cowl = cone([0, -0.72, -0.08], [0, -1.42, -0.1], 0.7, 0.68);
  return (x, y, z) => {
    let d = smin(f(x, y, z) - 0.13, bun(x, y, z), 0.3);
    d = smin(d, cowl(x, y, z), 0.34);
    // lipatan di bawah dagu dan sisi pipi
    const a = Math.atan2(x, z + 0.1);
    const m = smooth(-0.55, -1.15, y);
    d -= 0.026 * m * Math.sin(a * 4 + y * 7.5 + 0.6) + 0.012 * m * Math.sin(a * 9 - y * 11);
    // garis lipatan kecil di atas dahi -> sisi
    d -= 0.008 * smooth(0.1, 0.9, y) * Math.min(1, Math.hypot(x, z + 0.1) / 0.7) ** 2 * Math.sin(a * 3 + y * 9);
    // bukaan muka
    const qx = x / 0.83, qy = (y + 0.07) / 1.0;
    const o = (Math.pow(Math.pow(Math.abs(qx), 2.3) + Math.pow(Math.abs(qy), 2.3), 1 / 2.3) - 1) * 0.83;
    return smax(d, -Math.max(o, -(z - 0.05)), 0.11);
  };
};

const shade = (occ: SDF, reach: number, lo: number) => (p: V3, n: V3): V3 => {
  const v = mix(lo, 1, occlusion(occ, p, n, reach));
  return [v, v, v];
};

export const buildHijab = (h: HeadShape, b: BodyShape): {hood: MeshData; drape: MeshData; occluder: SDF} => {
  const hood = hoodSDF(h);
  const face = faceSDF(h);
  const occ: SDF = (x, y, z) => Math.min(hood(x, y, z), face(x, y, z));
  const T = b.torso[0][0];
  const k = b.shoulder[0] / 0.72;
  /** badan kecil = labuh yang lebih pendek */
  const q = Math.min(1, b.eye / 7.5);
  const torso = torsoSDF(b, 0.1, T + 0.4, b.hem, 0.1);
  const cape = (x: number, y: number, z: number) => cone([0, T + 0.42, -0.02], [0, T - 0.72 * q, 0.02], 0.5, 1.0 * k)(x, y, z / 0.8) * 0.8;
  const drape: SDF = (x, y, z) => {
    const a = Math.atan2(x, z + 0.12);
    let d = smin(torso(x, y, z), cape(x, y, z), 0.25);
    const m = smooth(T + 0.1, T - 1.5, y);
    d -= 0.045 * m * Math.sin(a * 6 + 1.1 * Math.sin(y * 1.8) + 0.4) + 0.016 * m * Math.sin(a * 13 - y * 2.2);
    // kain bertindih menyerong di dada
    const side = (x * 0.86 + (y - T + 0.62) * 0.5) * 0.9;
    d -= 0.055 * smooth(-0.1, 0.25, z) * Math.exp(-((side / (side < 0 ? 0.34 : 0.075)) ** 2));
    // hujung kain: labuh di tengah depan, naik di bahu
    const ax = Math.abs(x) / k;
    const front = T - 1.92 * q + 1.15 * q * Math.pow(Math.min(ax, 1.3), 1.7);
    const back = T - 1.75 * q + 0.75 * q * Math.pow(Math.min(ax, 1.3), 1.8);
    const hem = mix(back, front, smooth(-0.35, 0.25, z));
    return smax(d, (hem - y) * 0.8, 0.05);
  };
  const occD: SDF = (x, y, z) => Math.min(drape(x, y, z), hood(x, y - b.eye, z));
  return {
    hood: surfaceNets(hood, [-1.4, -2.3, -1.75], [1.4, 1.65, 1.35], 0.048, shade(occ, 0.5, 0.42)),
    drape: surfaceNets(drape, [-1.5 * k, T - 2.1, -1.15], [1.5 * k, T + 0.75, 1.2], 0.055, shade(occD, 0.6, 0.4)),
    occluder: hood,
  };
};
