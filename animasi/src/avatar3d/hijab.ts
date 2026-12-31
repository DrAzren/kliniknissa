// Tudung: serkup (ikut kepala) + labuh di dada (ikut badan), dengan lipatan kain.
//  - 'bawal': kain labuh menutup dada (watak cerita)
//  - 'lilit': kain dililit kemas di leher dan masuk ke dalam kot, dengan anak tudung (Dr. Aminah)
import {BodyShape, torsoSDF} from './body';
import {cone, ell, MeshData, mix, occlusion, SDF, smax, smin, smooth, surfaceNets, V3} from './geo';
import {faceSDF, HeadShape} from './head';

export type HijabStyle = 'bawal' | 'lilit';

/** Serkup di ruang kepala. */
export const hoodSDF = (h: HeadShape, style: HijabStyle = 'bawal'): SDF => {
  if (style === 'lilit') return wrapHoodSDF(h);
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

/** Bukaan muka gaya lilit: bujur, sedikit meruncing di dahi. */
const oval = (x: number, y: number, top: number, side: number) => {
  const up = y > -0.07;
  const n = up ? 1.95 : 2.25;
  const ry = up ? top + 0.07 : 1.0;
  return (Math.pow(Math.pow(Math.abs(x / side), n) + Math.pow(Math.abs((y + 0.07) / ry), n), 1 / n) - 1) * side;
};
const wrapHoodSDF = (h: HeadShape): SDF => {
  const f = faceSDF(h);
  const dome = ell([0, 0.3, -0.13], [1.03, 1.235, 1.14], 2.06);
  const bun = ell([0, 0.1, -0.9], [0.68, 0.62, 0.52]);
  const cowl = cone([0, -0.68, -0.08], [0, -1.3, -0.1], 0.68, 0.5);
  const ridge = (o: number, c: number, w: number) => Math.exp(-(((o - c) / w) ** 2));
  return (x, y, z) => {
    let d = smin(smin(f(x, y, z) - 0.115, dome(x, y, z), 0.12), bun(x, y, z), 0.3);
    d = smin(d, cowl(x, y, z), 0.3);
    const o = oval(x, y, 0.94, 0.84);
    // lipatan kain yang melingkari muka dari sisi ke bawah dagu
    const side = smooth(0.25, 0.75, Math.abs(x) + Math.max(0, -y - 0.5) * 1.3) * smooth(-0.6, 0.1, z);
    d -= side * (0.03 * ridge(o, 0.16, 0.055) + 0.026 * ridge(o, 0.34, 0.07));
    // lipatan halus mengikut lilitan
    const a = Math.atan2(x, z + 0.1);
    d -= 0.01 * smooth(-0.45, -1.05, y) * Math.sin(y * 15 + a * 3.2);
    return smax(d, -Math.max(o, -(z - 0.05)), 0.1);
  };
};
/** Anak tudung: jalur nipis di bawah tepi tudung, nampak di dahi. */
const capSDF = (h: HeadShape): SDF => {
  const f = faceSDF(h);
  return (x, y, z) => smax(f(x, y, z) - 0.05, -Math.max(oval(x, y, 0.845, 0.86), -(z - 0.05)), 0.03);
};
/** Lilitan di leher (ruang badan): beberapa gelung kain condong yang meleweh di depan. */
const wrapSDF = (b: BodyShape): SDF => {
  const T = b.torso[0][0];
  const k = b.shoulder[0] / 0.72;
  // [tinggi, leweh depan, senget, jejari x, jejari z, tebal]
  const R: [number, number, number, number, number, number][] = [
    [T + 0.16, 0.12, 0.04, 0.45, 0.41, 0.16],
    [T + 0.09, 0.3, -0.07, 0.55, 0.48, 0.15],
    [T + 0.05, 0.53, 0.06, 0.66, 0.59, 0.14],
    [T + 0.03, 0.8, -0.03, 0.7, 0.6, 0.13],
  ];
  const core = cone([0, T + 0.18, -0.06], [0, T - 0.42, 0.02], 0.46 * k, 0.5 * k);
  return (x, y, z) => {
    let d = core(x, y, z);
    const a = Math.atan2(x, z);
    const c = (1 + Math.cos(a)) / 2;
    for (const [y0, droop, tilt, rx, rz, r] of R) {
      const cy = y0 - droop * Math.pow(c, 1.9) + tilt * Math.sin(a) + 0.012 * Math.sin(a * 5 + y0 * 9);
      const g = Math.hypot(x / (rx * k), z / rz);
      const dr = (g - 1) * Math.min(rx * k, rz);
      const dy = (y - cy) / 1.25;
      d = smin(d, Math.hypot(dr, dy) - r, 0.055);
    }
    return d;
  };
};

const shade = (occ: SDF, reach: number, lo: number) => (p: V3, n: V3): V3 => {
  const v = mix(lo, 1, occlusion(occ, p, n, reach));
  return [v, v, v];
};

export const buildHijab = (h: HeadShape, b: BodyShape, style: HijabStyle = 'bawal'): {hood: MeshData; drape: MeshData; cap?: MeshData; wrap?: SDF; occluder: SDF} => {
  const hood = hoodSDF(h, style);
  const face = faceSDF(h);
  const occ: SDF = (x, y, z) => Math.min(hood(x, y, z), face(x, y, z));
  const T = b.torso[0][0];
  if (style === 'lilit') {
    const wrap = wrapSDF(b);
    const cap = capSDF(h);
    const occW: SDF = (x, y, z) => Math.min(wrap(x, y, z), hood(x, y - b.eye, z));
    const w = 0.95 * (b.shoulder[0] / 0.72);
    return {
      hood: surfaceNets(hood, [-1.4, -2.0, -1.75], [1.4, 1.65, 1.35], 0.044, shade(occ, 0.42, 0.42)),
      drape: surfaceNets(wrap, [-w, T - 1.05, -0.95], [w, T + 0.5, 0.95], 0.03, shade(occW, 0.4, 0.3)),
      cap: surfaceNets(cap, [-0.8, 0.35, 0.1], [0.8, 1.25, 1.3], 0.036, shade(occ, 0.4, 0.5)),
      wrap,
      occluder: (x, y, z) => Math.min(hood(x, y, z), cap(x, y, z)),
    };
  }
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
