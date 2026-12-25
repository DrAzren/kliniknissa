// Gerak bibir daripada words.json: setiap perkataan dipecah kepada bunyi (huruf Melayu), dan tempoh perkataan
// dibahagi mengikut berat bunyi. Tiada analisis audio diperlukan kerana Scribe sudah memberi masa setiap perkataan.
import {WordsFile} from '../lib/timeline';
import {FaceParams} from './face';
import {clamp01, mix} from './geo';

/** [bukaan atas, bukaan bawah, separuh lebar, bulat] */
type Shape = [number, number, number, number];
const V: Record<string, Shape> = {
  a: [0.03, 0.2, 0.25, 0],
  e: [0.025, 0.11, 0.265, 0],
  i: [0.02, 0.07, 0.285, 0],
  o: [0.045, 0.135, 0.165, 0.85],
  u: [0.035, 0.08, 0.125, 1],
  // konsonan
  m: [0, 0, 0.235, 0],
  f: [0.012, 0.035, 0.225, 0],
  w: [0.03, 0.06, 0.13, 0.9],
  s: [0.018, 0.05, 0.255, 0],
  l: [0.022, 0.08, 0.24, 0],
  k: [0.02, 0.07, 0.235, 0],
};
const CONS: Record<string, string> = {
  b: 'm', m: 'm', p: 'm', f: 'f', v: 'f', w: 'w', s: 's', z: 's', c: 's', j: 's', y: 'i', l: 'l', r: 'l', n: 'l', t: 'l', d: 'l', k: 'k', g: 'k', h: 'k', q: 'k', x: 's',
};

export type Viseme = {t: number; s: Shape};

export const visemes = (wf: WordsFile): Viseme[] => {
  const out: Viseme[] = [];
  const rest: Shape = [0, 0, 0.24, 0];
  let prevEnd = -1;
  for (const w of wf.words) {
    const txt = w.text.toLowerCase().normalize('NFD').replace(/[^a-z]/g, '').replace(/ng|ny/g, 'n').replace(/sy/g, 's').replace(/kh/g, 'k');
    if (!txt) continue;
    if (w.start - prevEnd > 0.14) {
      if (prevEnd > 0) out.push({t: prevEnd + 0.06, s: rest});
      out.push({t: Math.max(0, w.start - 0.07), s: rest});
    }
    const parts = [...txt].map((ch) => {
      const v = 'aeiou'.includes(ch);
      return {s: V[v ? ch : CONS[ch] ?? 'k'], w: v ? 1 : V[CONS[ch] ?? 'k'] === V.m ? 0.62 : 0.45};
    });
    const sum = parts.reduce((a, p) => a + p.w, 0);
    const dur = Math.max(0.08, w.end - w.start);
    let t = w.start;
    for (const p of parts) {
      const d = (p.w / sum) * dur;
      out.push({t: t + d / 2, s: p.s});
      t += d;
    }
    prevEnd = w.end;
  }
  if (prevEnd > 0) out.push({t: prevEnd + 0.08, s: rest});
  return out;
};

const cache = new WeakMap<WordsFile, Viseme[]>();
const seq = (wf: WordsFile) => {
  let v = cache.get(wf);
  if (!v) cache.set(wf, (v = visemes(wf)));
  return v;
};

/** Bentuk mulut pada masa t (saat), dilembutkan ~70 ms. `talk` 0..1 = seberapa banyak mulut sedang bercakap. */
export const mouthAt = (wf: WordsFile, t: number): {s: Shape; talk: number} => {
  const v = seq(wf);
  const R = 0.055;
  let W = 0;
  const s: Shape = [0, 0, 0, 0];
  // cari julat berdekatan
  let lo = 0, hi = v.length - 1;
  while (lo < hi) {
    const m = (lo + hi) >> 1;
    if (v[m].t < t - R * 2) lo = m + 1;
    else hi = m;
  }
  for (let i = Math.max(0, lo - 1); i < v.length && v[i].t < t + R * 2; i++) {
    const k = Math.exp(-(((v[i].t - t) / R) ** 2));
    W += k;
    for (let j = 0; j < 4; j++) s[j] += v[i].s[j] * k;
  }
  if (W < 0.02) {
    // antara dua bunyi jarang (vokal panjang): campur linear
    const b = v.findIndex((x) => x.t >= t);
    if (b <= 0) return {s: [0, 0, 0.24, 0], talk: 0};
    const a = b - 1;
    const u = clamp01((t - v[a].t) / Math.max(1e-3, v[b].t - v[a].t));
    for (let j = 0; j < 4; j++) s[j] = mix(v[a].s[j], v[b].s[j], u);
  } else for (let j = 0; j < 4; j++) s[j] /= W;
  const near = wf.words.some((w) => t > w.start - 0.09 && t < w.end + 0.09);
  return {s, talk: near ? 1 : 0};
};

/** Campurkan gerak bibir ke dalam mood semasa: senyum/sedih masih kelihatan pada hujung bibir. */
export const speak = (f: FaceParams, m: {s: Shape; talk: number}, gain = 1.25): FaceParams => {
  const [u, l, w, r] = m.s;
  const k = Math.min(1, (u + l) * 9) * m.talk;
  const closed = m.talk * (1 - Math.min(1, (u + l) * 30));
  return {
    ...f,
    mU: mix(f.mU * (1 - closed), u * gain, m.talk),
    mL: mix(f.mL * (1 - closed), l * gain, m.talk),
    mW: mix(f.mW, w + (f.smile > 0.3 ? 0.035 * (1 - r) : 0), 0.85 * m.talk),
    mC: mix(f.mC, f.mC * 0.75, k),
    round: mix(f.round, r, m.talk),
  };
};
