// Kot makmal putih terbuka di depan: badan kot labuh ke lutut, lapel, poket besar, butang, dan tunik di dalam.
// Leher dibiarkan terbuka kerana lilitan tudung menutupnya.
import {BodyShape, frontOf, panel, seam, torsoSDF} from './body';
import {MeshData, mix, normalAt, occlusion, SDF, smax, smooth, surfaceNets, sweep, V3} from './geo';

export type Coat = {
  /** kain kot (putih) */
  coat: MeshData[];
  /** tunik di dalam bukaan */
  tunic: MeshData[];
  /** jahitan, tepi poket, lubang butang */
  trim: MeshData[];
  button: MeshData[];
  /** permukaan luar kot + lapel, untuk stetoskop */
  surf: SDF;
};

/** Jarak bertanda ke poligon 2D (negatif = di dalam). */
const poly2 = (v: [number, number][]) => (px: number, py: number) => {
  let d = (px - v[0][0]) ** 2 + (py - v[0][1]) ** 2;
  let s = 1;
  for (let i = 0, j = v.length - 1; i < v.length; j = i, i++) {
    const ex = v[j][0] - v[i][0], ey = v[j][1] - v[i][1];
    const wx = px - v[i][0], wy = py - v[i][1];
    const t = Math.max(0, Math.min(1, (wx * ex + wy * ey) / (ex * ex + ey * ey)));
    d = Math.min(d, (wx - ex * t) ** 2 + (wy - ey * t) ** 2);
    const c = [py >= v[i][1], py < v[j][1], ex * wy > ey * wx];
    if (c.every(Boolean) || c.every((q) => !q)) s = -s;
  }
  return s * Math.sqrt(d);
};

/** `near` = benda lain di ruang badan (lilitan tudung) yang meneduhkan kot. */
export const buildCoat = (b: BodyShape, near: SDF): Coat => {
  const T = b.torso[0][0];
  const k = b.shoulder[0] / 0.72;
  const last = b.torso[b.torso.length - 1];
  const hem = b.knee + 0.12;
  const L: BodyShape = {...b, hem, torso: [...b.torso, [hem, last[1] * 1.08, last[2] * 1.12, last[3]]]};
  const outer = torsoSDF(L, 0.1, T + 0.03, hem, 0.07);
  const tunicHem = hem + 0.2; // labuh hampir ke kelim kot, menutup celah antara kaki
  const tunic = torsoSDF(L, 0.015, T + 0.03, tunicHem, 0.05);

  /* bukaan: lebar di dada, sempit di pinggang, longgar semula di bawah */
  const yV = T - 1.72 * k;
  const open = (y: number) => (y > yV ? mix(0.15, 0.4, Math.pow(Math.min(1, (y - yV) / (T - yV)), 0.85)) : mix(0.15, 0.27, smooth(yV, hem, y) * 0.4 + 0.6 * ((yV - y) / (yV - hem)))) * k;
  const slot: SDF = (x, y, z) => Math.max((Math.abs(x) - open(y)) * 0.96, -(z - 0.02));
  const coatF: SDF = (x, y, z) => smax(outer(x, y, z), -Math.max(slot(x, y, z), -(tunic(x, y, z) + 0.035)), 0.03);

  /* lapel: kepingan nipis di atas permukaan kot */
  const yL = yV + 0.02;
  const lap = (m: 1 | -1) => {
    const p: [number, number][] = [
      [open(T - 0.36 * k) - 0.03, T - 0.36 * k], [open(T - 0.6 * k) - 0.025, T - 0.6 * k], [open(T - 1.2 * k) - 0.02, T - 1.2 * k], [open(yL) - 0.005, yL],
      [open(yL) + 0.05 * k, yL + 0.12 * k], [0.5 * k, T - 1.24 * k], [0.73 * k, T - 0.86 * k], [0.52 * k, T - 0.8 * k], [0.55 * k, T - 0.72 * k], [0.72 * k, T - 0.66 * k], [0.7 * k, T - 0.38 * k],
    ];
    return poly2(p.map(([x, y]) => [x * m, y]));
  };
  const laps = [lap(1), lap(-1)] as const;
  const lapF = (i: 0 | 1): SDF => (x, y, z) => smax(smax(outer(x, y, z) - 0.06, -(outer(x, y, z) + 0.01), 0.012), Math.max(laps[i](x, y), -z), 0.03);
  const surf: SDF = (x, y, z) => {
    const o = outer(x, y, z);
    if (z < 0.05 || o > 0.4) return o;
    return Math.min(o, smax(o - 0.06, Math.min(laps[0](x, y), laps[1](x, y)), 0.03));
  };
  const all: SDF = (x, y, z) => Math.min(coatF(x, y, z), tunic(x, y, z), near(x, y, z), z > 0 ? smax(outer(x, y, z) - 0.06, Math.min(laps[0](x, y), laps[1](x, y)), 0.02) : 9);
  const tint = (lo: number, reach: number) => (p: V3, n: V3): V3 => {
    const a = occlusion(all, p, n, reach);
    // bayang kain putih: kebiruan lembut, bukan kelabu
    return [mix(lo, 1, a), mix(lo * 1.02, 1, a), mix(Math.min(1, lo * 1.12), 1, a)];
  };
  const w = 1.5 * k;
  const coat = [
    surfaceNets(coatF, [-w, hem - 0.2, -1.25], [w, T + 0.25, 1.25], 0.052, tint(0.42, 0.55)),
    surfaceNets(lapF(0), [0.05, yL - 0.12, 0.0], [0.85 * k, T + 0.12, 1.15], 0.032, tint(0.62, 0.3)),
    surfaceNets(lapF(1), [-0.85 * k, yL - 0.12, 0.0], [-0.05, T + 0.12, 1.15], 0.032, tint(0.62, 0.3)),
  ];
  const trim: MeshData[] = [];
  const button: MeshData[] = [];
  /* tepi lapel */
  for (const m of [1, -1]) {
    const P = (x: number, y: number): [number, number] => [x * k * m, T + y * k];
    trim.push(seam(surf, [P(0.545, -0.79), P(0.64, -0.825), P(0.725, -0.87), P(0.66, -1.0), P(0.5, -1.25), P(0.27, -1.58)], 0.011, 50));
    // tepi bukaan di bawah lapel
    trim.push(seam(outer, Array.from({length: 8}, (_, i) => {
      const y = mix(yL - 0.02, hem + 0.12, i / 7);
      return [(open(y) + 0.05) * m, y] as [number, number];
    }), 0.007, 40));
  }
  /* poket besar */
  const py0 = mix(hem, b.hip[1], 0.12), py1 = mix(hem, b.hip[1], 0.86);
  for (const m of [1, -1]) {
    const [x0, x1] = m > 0 ? [0.42 * k, 0.95 * k] : [-0.95 * k, -0.42 * k];
    trim.push(panel(outer, x0, x1, py0, py1, 0.09));
    trim.push(seam(outer, Array.from({length: 5}, (_, i) => [mix(x0, x1, i / 4), py1 - 0.13] as [number, number]), 0.008, 16));
  }
  /* butang + lubang butang */
  for (const y of [yV - 0.28, yV - 0.98, yV - 1.68].filter((q) => q > hem + 0.2)) {
    const c = frontOf(outer, open(y) + 0.13 * k, y, 0);
    const n = normalAt(outer, c);
    const at = (d: number): V3 => [c[0] + n[0] * d, c[1] + n[1] * d, c[2] + n[2] * d];
    button.push(sweep([at(-0.02), at(0.0), at(0.022), at(0.034)], {segs: 22, up: [0, 1, 0], size: (t) => [t > 0.9 ? 0.048 : 0.058, t > 0.9 ? 0.048 : 0.058], caps: true}));
    trim.push(seam(outer, [[-(open(y) + 0.08), y], [-(open(y) + 0.14), y], [-(open(y) + 0.2), y]], 0.01, 6));
  }
  /* kelim bawah */
  trim.push(seam(outer, Array.from({length: 7}, (_, i) => [mix(open(hem) + 0.06, 0.98 * k, i / 6), hem + 0.12] as [number, number]), 0.008, 26));
  trim.push(seam(outer, Array.from({length: 7}, (_, i) => [-mix(open(hem) + 0.06, 0.98 * k, i / 6), hem + 0.12] as [number, number]), 0.008, 26));

  const tun = surfaceNets(tunic, [-0.56 * k, tunicHem - 0.15, 0.05], [0.56 * k, T + 0.1, 1.15], 0.05, tint(0.5, 0.5));
  return {coat, tunic: [tun], trim, button, surf};
};
