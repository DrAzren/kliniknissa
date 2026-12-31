// VIDEO 02 31 Dis: kerap marah anak (Puan Intan, 36, dan Harith). Semua muka = avatar 3D yang dibina dengan kod.
import React from 'react';
import * as THREE from 'three';
import {Actor} from '../../avatar3d/actor';
import {CAST} from '../../avatar3d/cast';
import {clamp01, ease, G, lerp, once, P3, plaque, pop, ramp, show, Shot, smoke, still, sweat, tears} from '../../avatar3d/kit3d';
import {runLegs, runPose} from '../../avatar3d/poses';
import {backpack, banSign, heart} from '../../avatar3d/props';
import * as K from '../../avatar3d/props3';
import * as Q from '../../avatar3d/props4';
import {text3} from '../../avatar3d/text3';
import {at, C, Closing3D, Five3D, Mid, Name, Pill, row3, SceneProps, tag3, tick3, useCurrentFrame} from '../_kit3d/shared';

const beg = (k = 'bp') => once(k, () => backpack('#4F8FE8', '#2F6BC2'));
const RED = '#E5404B';
/** Hati kecil yang terapung. */
const hearts = (key: string, k: number, a: number, pts: P3[], s = 0.42) => pts.map((q, i) => show(once(`h|${key}${i}`, () => heart(['#EC4B77', '#FF9FC2', '#F6C945', '#ffffff'][i % 4])), k, a + i * 5, q, s, {seed: i, rot: [0, 0, 0.16 * (i % 2 ? -1 : 1)]}));

const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJerit = at(p, 'menjerit', 1), aLepas = at(p, 'lepas tu', 2.3), aAnda = at(p, 'Anda tak', 3.8), aTak = at(p, 'tak keseorangan', 4.3);
  const shake = f > aJerit - 4 && f < aLepas ? 0.05 * Math.sin(f * 2.4) : 0;
  return (
    <Shot
      p={p}
      set="dapur"
      cam={{x: 0, y: 7.9, h: 14.2, pitch: 2}}
      actors={[
        {preset: CAST.intan, x: -2.2 + shake, z: 0, yaw: [[0, 20], [aLepas, 8]], mood: [[0, 'angry'], [aJerit - 5, 'shout'], [aLepas, 'sad'], [aTak, 'worried']], pose: [[0, 'hips'], [aJerit - 6, 'explain'], [aLepas, 'headBoth'], [aAnda + 6, 'clasp']], flush: {color: RED, amount: 0.34 * ramp(f, aJerit - 8, 8) * (1 - ramp(f, aLepas, 12))}, look: [[0, [0.04, -0.03]], [aLepas, [0, -0.03]], [aAnda + 6, [0.04, 0]]]},
        {preset: CAST.harith, x: -0.25, z: 1.5, yaw: [[0, -14], [aLepas, 0]], mood: [[0, 'worried'], [aJerit - 3, 'shock'], [aLepas, 'sad']], pose: [[0, 'clasp'], [aJerit - 4, 'ears'], [aLepas + 6, 'clasp']], carry: [beg()]},
        {preset: CAST.aminah, x: 2.05, z: 0, yaw: -14, talk: true, mood: [[0, 'worried'], [aAnda, 'smile']], pose: [[0, 'chin'], [aLepas - 6, 'explain2'], [aAnda, 'heart']], flip: true, look: [[0, [-0.05, -0.02]], [aLepas, [0, 0]]]},
      ]}
      extra={(k) => G(
        show(once('cepat', () => Q.shout3('CEPAT!', 0.62)), k, aJerit - 3, [-1.55, 10.4, 0.6], 0.82, {out: aLepas - 2, rot: [0, 0, 0.06]}),
        ...hearts('in', k, aTak, [[0.4, 10.2, 0.3], [-0.6, 9.7, 0.3], [2.95, 10.25, 0]]),
      )}
    />
  );
};

const Intan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPagi = at(p, 'Pagi sekolah', 2.3), aSemua = at(p, 'semua nak', 3.2);
  if (f < aPagi - 3)
    return (
      <Shot p={p} set="dapur" cam={{x: 0, y: 7.4, h: 11.8, pitch: 2}} actors={[{preset: CAST.intan, x: 0, z: 0.4, yaw: 4, mood: 'smile', pose: 'wave'}]}>
        <Name a={3} text="Puan Intan, 36 tahun" />
      </Shot>
    );
  const t = f - aPagi;
  const ph = t * 0.42;
  const ring = Math.sin(f * 2.1) * 0.12;
  return (
    <Shot
      p={p}
      set="dapur"
      cam={{x: 0, y: 7.5, h: 13.8, pitch: 2}}
      actors={[
        {preset: CAST.intan, x: 1.55, z: -0.2, yaw: [[0, -20], [aSemua, -8]], mood: [[0, 'worried'], [aSemua + 8, 'tired']], pose: [[0, 'point'], [aSemua, 'headBoth']], flip: true, wear: [sweat('int', f)]},
        {preset: CAST.harith, x: lerp(-4.3, 5.6, clamp01(t / 52)), z: 1.7, yaw: 58, mood: 'worried', pose: runPose(ph), legs: runLegs(ph, 0.9), carry: [beg()]},
      ]}
      extra={(k) => G(show(once('jam', () => K.setClock(K.clock3('#E4629F', true), 7)), k, aPagi - 2, [-1.75, 9.35, 0.4], 1.15, {rot: [0, 0.12, ring], bob: 0.03}))}
    />
  );
};

/** Gelas susu tumbang di atas meja; Harith di belakang meja. */
const Meja: React.FC<{p: SceneProps; a: number; actor: Actor; id: string; extra?: (k: number) => THREE.Object3D}> = ({p, a, actor, id, extra}) => (
  <Shot
    p={p}
    set="dapur"
    push={1.02}
    cam={{x: 0.35, y: 4.55, h: 8.8, pitch: 9}}
    actors={[actor]}
    extra={(k) => {
      const TOP = 2.95;
      const u = clamp01((k - a) / 8) ** 1.7;
      const g = once(`gls|${id}`, () => Q.milk3());
      (g.userData.milk as THREE.Object3D).visible = u < 0.55;
      still(g, [-0.35 + 0.42 * u, TOP + 0.4 * u, 1.05], 1.05, [0, 0, -1.56 * u]);
      const s = once(`tmp|${id}`, () => Q.spill3(0.62, 1.7));
      (s.userData.set as (u: number, f: number) => void)(ramp(k, a + 5, 26), k);
      still(s, [0.95, TOP + 0.02, 1.0]);
      return G(still(once(`mj|${id}`, () => Q.table3(7.4, TOP, 1.9)), [0, 0, 0.7]), g, s, extra?.(k));
    }}
  />
);
const Tumpah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSusu = at(p, 'susu tumpah', 0.3), aDia = at(p, 'dan dia menjerit', 1.4), aJerit = at(p, 'menjerit', 1.9), aAnak = at(p, 'Anaknya', 3), aDiam = at(p, 'terdiam', 4.3), aMata = at(p, 'Matanya', 5.1);
  if (f < aDia - 2) return <Meja p={p} id="t1" a={aSusu} actor={{preset: CAST.harith, x: -0.95, z: -0.75, yaw: 10, mood: [[0, 'smile'], [aSusu, 'shock']], pose: [[0, 'explain2'], [aSusu + 4, 'cheer']], look: [0.04, -0.05]}} />;
  if (f < aAnak - 3) {
    const sh = f > aJerit - 3 ? 0.06 * Math.sin(f * 2.6) : 0;
    return (
      <Shot
        p={p}
        set="dapur"
        push={1.08}
        cam={{x: sh, y: 7.75, h: 10.6, pitch: -2}}
        actors={[{preset: CAST.intan, x: -0.5, z: 0.4, yaw: 8, mood: [[0, 'angry'], [aJerit - 5, 'shout']], pose: [[0, 'hips'], [aJerit - 6, 'explain']], flush: {color: RED, amount: 0.42 * ramp(f, aDia, 12)}, look: [0.03, -0.04]}]}
        extra={(k) => G(
          show(once('jrt', () => Q.shout3('HARITH!', 0.6)), k, aJerit - 2, [0.62, 9.95, -0.4], 0.78, {rot: [0, 0, -0.07]}),
          smoke('kiri', k, [-1.85, 8.3, 0.2], {n: 5, rise: 1.5, size: 0.24, color: '#ffffff', alpha: 0.7, k: ramp(k, aDia + 4, 8)}),
          smoke('kanan', k, [0.85, 8.3, 0.2], {n: 5, rise: 1.5, size: 0.24, color: '#ffffff', alpha: 0.7, k: ramp(k, aDia + 4, 8)}),
        )}
      />
    );
  }
  return (
    <Shot
      p={p}
      set="dapur"
      push={1.12}
      cam={{x: 0, y: 5.55, h: 9.2, pitch: 0}}
      actors={[{preset: CAST.harith, x: 0, z: 0.8, yaw: [[0, -4], [aDiam, 3]], mood: [[0, 'shock'], [aDiam - 4, 'sad']], pose: [[0, 'clasp']], look: [[0, [0, 0.03]], [aDiam, [0, -0.045]]], head: [0.1 * ramp(f, aDiam, 16), 0, 0], wear: f > aMata - 3 ? [tears('hr', f, 0.55 + 0.6 * ramp(f, aMata, 24))] : []}]}
      extra={(k) => G(show(once('titik', () => K.say3('. . .', {tail: 'left', em: 0.62})), k, aDiam - 4, [1.62, 7.35, 0.6], 0.85, {out: aMata - 6}))}
    />
  );
};

const Malam: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTengok = at(p, 'Intan tengok', 1.1), aTidur = at(p, 'tidur', 2.1), aDia = at(p, 'dan dia', 2.7), aNangis = at(p, 'menangis', 3.7);
  const br = 0.03 * Math.sin(f * 0.09);
  return (
    <Shot
      p={p}
      set="bilikMalam"
      push={1.06}
      cam={{x: -0.3, y: 6.1, h: 12.6, pitch: 3}}
      actors={[
        {preset: CAST.intan, x: 0.95, z: -1.35, yaw: [[0, -12], [aDia, -6]], mood: [[0, 'tired'], [aTengok, 'sad'], [aNangis - 10, 'cry']], pose: [[0, 'clasp'], [aDia, 'heart']], look: [[0, [-0.04, -0.045]]], head: [0.16, -0.08, 0], wear: f > aDia ? [tears('int', f, 1.1 * ramp(f, aDia, 14))] : []},
        {preset: CAST.harithRumah, x: 2.02, y: 2.42 + br * 0.4, z: 0.85, scale: 0.8, tilt: [0, 79], mood: 'calm', pose: 'down', noShadow: true},
      ]}
      extra={(k) => G(
        still(once('ktl', () => Q.bedFront('#5E78C8')), [0.35, 0, 0.8], 0.94),
        ...[0, 1, 2].map((i) => {
          const u = ((k - aTidur) / 48 + i / 3) % 1;
          const z = once(`zz${i}`, () => text3('z', 0.7, '#C9D2FF', {depth: 0.1, bevel: 0.02}));
          z.visible = k > aTidur - 4 && u > 0;
          return still(z, [-2.35 + 0.6 * u + 0.15 * Math.sin(u * 6), 4.6 + 2.1 * u, 1.4], Math.max(0.01, 0.5 + 0.55 * u) * Math.min(1, (1 - u) * 5), [0, 0, 0.1]);
        }),
      )}
    />
  );
};

const Marah: React.FC<SceneProps> = (p) => {
  const aBiasa = at(p, 'emosi biasa', 0.7), aKerap = at(p, 'terlalu kerap', 2.5), aHidup = at(p, 'mengganggu hidup', 3.7), aHub = at(p, 'hubungan', 4.8), aJangan = at(p, 'jangan biarkan', 5.5);
  const E: Q.Emo[] = ['happy', 'sad', 'angry', 'fear'];
  return (
    <Shot
      p={p}
      set="studio"
      push={1.02}
      cam={{x: 0, y: 8.5, h: 14.6, pitch: 1}}
      actors={[{preset: CAST.aminah, x: 0, z: 0.5, talk: true, mood: [[0, 'smile'], [aKerap, 'worried'], [aJangan, 'serious']], pose: [[0, 'explain'], [aKerap, 'explain2'], [aJangan - 3, 'stop']]}]}
      extra={(k) => G(
        ...E.map((m, i) => show(once(`em${m}`, () => Q.emo3(m)), k, aBiasa - 12 + i * 5, [(i - 1.5) * 1.92, 10.85, 0.4], m === 'angry' ? 1 + 0.12 * ramp(k, aKerap - 6, 8) : 1, {seed: i, out: m === 'angry' ? aHidup - 6 : aKerap - 4 + i * 4})),
        ...[0, 1, 3].map((i, n) => show(once(`mr${i}`, () => Q.emo3('angry')), k, aKerap + 5 + n * 5, [(i - 1.5) * 1.92, 10.85, 0.4], 1.05, {seed: i + 4, out: aHidup - 6})),
        show(plaque('mr', () => K.setClock(K.clock3('#8E74E8'), 9), 'Hidup', {w: 2.8, h: 2.6, s: 0.88, at: [0, 0.38, 0.4], em: 0.44}), k, aHidup + 2, [-1.7, 10.75, 0.3], 1, {seed: 1, rot: [0, 0.08, 0]}),
        show(plaque('mr', () => K.crackHeart(), 'Hubungan', {w: 2.8, h: 2.6, s: 0.88, at: [0, 0.38, 0.4], em: 0.42}), k, aHub - 2, [1.7, 10.75, 0.3], 1, {seed: 2, rot: [0, -0.08, 0]}),
      )}
    />
  );
};

const Lima: React.FC<SceneProps> = (p) => <Five3D p={p} word="CARA" set="studioTeal" doctor="aminah" aFive={at(p, 'lima cara', 0.6)} />;

const Satu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJan = at(p, 'Jantung laju', 2.4), aOtot = at(p, 'otot tegang', 3.5), aPanas = at(p, 'badan rasa', 4.6), aItu = at(p, 'Itu masa', 5.9), aHenti = at(p, 'berhenti', 6.9);
  const hot = ramp(f, aPanas, 14) * (1 - 0.6 * ramp(f, aHenti, 14));
  const jit = f > aOtot && f < aHenti ? 0.025 * Math.sin(f * 2.7) : 0;
  return (
    <Shot
      p={p}
      set="studioBlue"
      push={1.02}
      cam={{x: 0, y: 8.5, h: 14.6, pitch: 1}}
      actors={[{preset: CAST.intan, x: jit, z: 0.5, mood: [[0, 'curious'], [aJan, 'worried'], [aOtot, 'angry'], [aHenti - 2, 'serious']], pose: [[0, 'clasp'], [aJan - 3, 'heart'], [aOtot - 3, 'azam'], [aHenti - 5, 'stop']], flush: {color: RED, amount: 0.45 * hot}, wear: f > aPanas ? [sweat('st', f, 1.1)] : []}]}
      extra={(k) => {
        const beat = 1 + 0.16 * Math.max(0, Math.sin(k * 0.62)) ** 3;
        const pj = plaque('am', () => heart(RED), 'Jantung laju', {w: 2.24, h: 2.3, s: 0.82, at: [0, 0.34, 0.42], em: 0.31});
        pj.children[1].scale.setScalar(0.82 * beat);
        const out = aHenti - 8;
        return G(
          show(pj, k, aJan - 2, [-2.45, 10.85, 0.4], 1, {rot: [0, 0.1, 0], out}),
          show(plaque('am', () => Q.muscle3(), 'Otot tegang', {w: 2.24, h: 2.3, s: 0.76, at: [0.08, 0.32, 0.42], em: 0.32}), k, aOtot - 2, [0, 10.85, 0.4], 1, {seed: 2, out}),
          show(plaque('am', () => Q.flame3(), 'Badan panas', {w: 2.24, h: 2.3, s: 0.84, at: [0, 0.34, 0.42], em: 0.31}), k, aPanas - 1, [2.45, 10.85, 0.4], 1, {seed: 4, rot: [0, -0.1, 0], out}),
          show(once('stop', () => Q.stop3()), k, aHenti - 1, [0, 10.75, 0.8], 1.12, {rot: [0, 0, 0.02], bob: 0.03}),
        );
      }}
    />
  );
};

const Dua: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aHenti = at(p, 'Berhenti seketika', 0.8), aPasti = at(p, 'Pastikan', 2.3), aSelamat = at(p, 'selamat', 2.9), aAlih = at(p, 'beralih', 3.6), aKira = at(p, 'kira sampai', 5), aTarik = at(p, 'tarik nafas', 6.5);
  if (f < aPasti - 3)
    return (
      <Shot
        p={p}
        set="studioTeal"
        cam={{x: 0, y: 7.7, h: 13.0, pitch: 1}}
        actors={[{preset: CAST.intan, x: -1.5, z: 0.3, yaw: 8, mood: [[0, 'angry'], [aHenti, 'serious']], pose: [[0, 'azam'], [aHenti - 4, 'stop']], flush: {color: RED, amount: 0.3 * (1 - ramp(f, aHenti, 20))}}]}
        extra={(k) => G(show(once('jeda', () => Q.pause3()), k, aHenti - 1, [1.75, 8.5, 0.3], 1.45, {rot: [0, -0.14, 0]}))}
      />
    );
  if (f < aKira - 3) {
    const go = ease((f - aAlih) / 30);
    return (
      <Shot
        p={p}
        set="ruangSiang"
        push={1.02}
        cam={{x: 0, y: 7.2, h: 13.4, pitch: 2}}
        actors={[
          {preset: CAST.harith, x: -1.75, z: 1.1, yaw: 6, mood: [[0, 'worried'], [aSelamat, 'smile']], pose: [[0, 'clasp'], [aSelamat, 'explain2']]},
          {preset: CAST.intan, x: lerp(0.75, 2.2, go), y: go > 0 && go < 1 ? 0.07 * Math.abs(Math.sin(f * 0.5)) : 0, z: lerp(0.2, 0.55, go), yaw: [[0, -22], [aAlih - 4, 38]], mood: [[0, 'serious'], [aSelamat, 'neutral']], pose: [[0, 'childShoulder'], [aAlih, 'down']], flip: true, look: [[0, [-0.05, -0.04]], [aAlih, [0.04, 0]]]},
        ]}
        extra={(k) => G(
          still(once('bola', () => K.ball3()), [-3.05, 0.62, 1.8], 0.8, [0.3, 0.4, 0]),
          show(once('slmt', () => Q.shield3()), k, aSelamat - 4, [-1.75, 8.45, 1.2], 0.92),
          show(once('pnh', () => { const g = new THREE.Group(); g.add(still(K.arrowUp3('#F6C945'), [0, 0, 0], 1, [0, 0, -Math.PI / 2])); return g; }), k, aAlih, [0.55 + 0.12 * Math.sin(k * 0.3), 9.9, 0.4], 1.0, {bob: 0}),
        )}
      />
    );
  }
  const n = Math.max(1, Math.min(10, 1 + Math.floor((f - aKira) / 4.4)));
  const inh = f >= aTarik ? 0.5 - 0.5 * Math.cos(((f - aTarik) / 46) * Math.PI * 2) : 0;
  return (
    <Shot
      p={p}
      set="studioTeal"
      push={1.03}
      cam={{x: 0, y: 8.3, h: 14.2, pitch: 1}}
      actors={[{preset: CAST.intan, x: 0, y: 0.06 * inh, z: 0.5, mood: [[0, 'neutral'], [aTarik - 8, 'calm']], pose: [[0, 'point'], [aTarik - 6, 'heart']], head: [-0.1 * inh, 0, 0]}]}
      extra={(k) => {
        const o = once(`no${n}`, () => text3(String(n), 2.3, '#F6C945', {depth: 0.2, bevel: 0.03}));
        const w = 1 - ramp(k, aTarik - 2, 6);
        const s = (n === 10 ? 1.1 : 1) * (1 + 0.18 * Math.max(0, 1 - ((k - aKira) % 4.4) / 3)) * Math.max(0.001, w);
        const wind = once('ang', () => K.wind3());
        const u = ((k - aTarik) / 46) % 1;
        return G(k >= aKira - 2 && w > 0.01 && still(o, [0, 10.75, 0.4], s, [0, -0.1, 0]), k > aTarik - 4 && still(wind, [lerp(3.0, 1.55, ease(u * 2)), 8.0, 1.2], 0.95 * Math.min(1, Math.max(0.001, (1 - u) * 2.2)), [0, Math.PI, 0]), k > aTarik - 4 && show(once('tn', () => tag3('Tarik nafas', '#2BB3A3', 0.5)), k, aTarik, [0, 10.7, 0.6], 1, {bob: 0.04}));
      }}
    />
  );
};

const Tiga: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJangan = at(p, 'Jangan lepaskan', 0.8), aPukul = at(p, 'Memukul bantal', 2.5), aJerit = at(p, 'menjerit', 3.6), aTak = at(p, 'tak meredakan', 4.1), aYang = at(p, 'Yang lebih', 5.5), aTenang = at(p, 'menenangkan', 6.9);
  if (f < aPukul - 3)
    return (
      <Shot
        p={p}
        set="studio"
        cam={{x: 0, y: 7.7, h: 13.0, pitch: 1}}
        actors={[{preset: CAST.aminah, x: -1.85, z: 0, yaw: 12, talk: true, mood: [[0, 'smile'], [aJangan, 'serious']], pose: [[0, 'explain2'], [aJangan - 4, 'stop']]}]}
        extra={(k) => G(
          show(once('grm', () => Q.emo3('angry', 1.15)), k, 5, [1.65, 8.55, 0], 1, {rot: [0, -0.1, 0.05 * Math.sin(k * 0.8)]}),
          smoke('g1', k, [0.95, 9.5, 0], {n: 5, rise: 1.1, size: 0.22, color: '#ffffff', alpha: 0.7}), smoke('g2', k, [2.35, 9.5, 0], {n: 5, rise: 1.1, size: 0.22, color: '#ffffff', alpha: 0.7}),
          show(once('bang', () => banSign()), k, aJangan + 12, [1.58, 8.5, 1.5], 1.52, {bob: 0}),
        )}
      />
    );
  if (f < aYang - 4) {
    const jerit = f >= aJerit - 4;
    const ph = Math.max(0, f - aPukul + 2) / 9;
    const side = Math.floor(ph) % 2 === 1;
    const hit = jerit ? 0 : Math.max(0, Math.sin((ph % 1) * Math.PI)) ** 2;
    return (
      <Shot
        p={p}
        set="studioBlue"
        push={1.02}
        cam={{x: 0, y: 7.1, h: 13.2, pitch: 1}}
        actors={[{preset: CAST.intan, x: -1.2, z: 0, yaw: jerit ? 6 : 34, mood: [[0, 'angry'], [aJerit - 4, 'shout']], pose: jerit ? 'headBoth' : 'punch', flip: !jerit && side, tilt: [4 * hit, 0], flush: {color: RED, amount: 0.42}, look: jerit ? [0, 0] : [0.04, -0.03]}]}
        extra={(k) => {
          const b = once('btl', () => Q.pillow3());
          b.scale.set(1.18 * (1 - 0.28 * hit), 1.18 * (1 + 0.08 * hit), 1.18);
          b.position.set(1.12 + 0.3 * hit, 5.45, 1.75);
          b.rotation.set(0, -0.5, 0.12 + 0.16 * hit);
          b.visible = k > aPukul - 4 && !jerit;
          return G(
            b,
            show(once('awn', () => K.cloud3('#C8324A', true)), k, aPukul, [1.95, 8.95, -0.4], 1.05, {bob: 0.1}),
            show(once('argh', () => Q.shout3('AARGH!', 0.56, '#F6C945', '#1E1A4A')), k, aJerit - 2, [1.55, 6.75, 0.8], 0.74, {rot: [0, 0, -0.06]}),
            show(once('x3', () => K.cross3()), k, aTak + 2, [2.75, 5.55, 1.4], 1.0, {bob: 0}),
          );
        }}
      />
    );
  }
  const u = ramp(f, aTenang - 6, 20);
  const inh = 0.5 - 0.5 * Math.cos((f / 46) * Math.PI * 2);
  return (
    <Shot
      p={p}
      set="studioTeal"
      push={1.03}
      cam={{x: 0, y: 7.9, h: 13.4, pitch: 1}}
      actors={[{preset: CAST.intan, x: -1.2, y: 0.05 * inh, z: 0.2, yaw: 6, mood: [[0, 'serious'], [aYang + 14, 'calm'], [aTenang + 14, 'smile']], pose: [[0, 'clasp'], [aYang + 4, 'heart']], head: [-0.08 * inh, 0, 0], flush: {color: RED, amount: 0.25 * (1 - ramp(f, aYang, 30))}}]}
      extra={(k) => G(
        u < 0.98 && still(once('awn2', () => K.cloud3('#C8324A', true)), [1.85, 9.2 + 0.1 * Math.sin(k / 17), 0], 1.1 * (1 - u) + 0.001),
        show(once('mth', () => Q.sun3(true)), k, aTenang, [1.75, 9.15, 0.1], 1.15, {rot: [0, -0.1, 0.04 * Math.sin(k * 0.1)]}),
        still(once('ang3', () => K.wind3()), [lerp(2.6, 0.75, ease(((k / 46) % 1) * 2)), 7.0, 1.3], 0.8 * Math.min(1, Math.max(0.001, (1 - ((k / 46) % 1)) * 2.2)), [0, Math.PI, 0]),
      )}
    />
  );
};

const Empat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aCakap = at(p, 'Cakap perasaan', 0.6), aLabel = at(p, 'jangan melabel', 2.1), aMak = at(p, 'Mak penat', 3.5), aPerlu = at(p, 'Mak perlukan', 4.6), aBukan = at(p, 'Bukan', 6.2), aKamu = at(p, 'Kamu ni', 6.5);
  if (f < aMak - 4)
    return (
      <Shot
        p={p}
        set="studioPink"
        cam={{x: 0, y: 7.7, h: 13.0, pitch: 1}}
        actors={[{preset: CAST.aminah, x: -1.85, z: 0, yaw: 12, talk: true, mood: [[0, 'smile'], [aLabel, 'serious']], pose: [[0, 'explain2'], [aCakap + 6, 'heart'], [aLabel - 3, 'stop']]}]}
        extra={(k) => G(
          show(row3('ckp', () => heart('#EC4B77'), 'Perasaan\nsendiri', {w: 3.5, h: 1.75, s: 0.7, em: 0.4}), k, aCakap + 8, [1.58, 9.2, 0.3], 1, {seed: 1, rot: [0, -0.08, 0]}),
          tick3('ck', k, aCakap + 20, [3.08, 8.38, 1.0], true, 0.6),
          show(row3('ckp', () => K.say3('?!', {tail: 'left', em: 0.8, bg: RED, fg: '#ffffff'}), 'Label\nanak', {w: 3.5, h: 1.75, s: 0.72, em: 0.42}), k, aLabel, [1.58, 7.1, 0.3], 1, {seed: 2, rot: [0, -0.08, 0]}),
          tick3('cx', k, aLabel + 12, [3.08, 6.28, 1.0], false, 0.6),
        )}
      />
    );
  const bad = f >= aBukan - 3;
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: 0, y: 6.95, h: 13.8, pitch: 2}}
      actors={[
        {preset: CAST.intan, x: -1.6, z: 0.2, yaw: 18, mood: bad ? 'shout' : [[0, 'tired'], [aPerlu, 'worried']], pose: bad ? 'point' : 'heart', flush: {color: RED, amount: bad ? 0.36 : 0}, look: [0.04, -0.04], talk: bad ? [[aKamu - 2, aKamu + 40]] : [[aMak - 2, aBukan - 6]]},
        {preset: CAST.harith, x: 1.6, z: 1.1, yaw: -16, mood: bad ? 'sad' : [[0, 'curious'], [aPerlu + 14, 'smile']], pose: bad ? 'clasp' : [[0, 'clasp'], [aPerlu + 14, 'explain2']], look: bad ? [0, -0.05] : [-0.04, 0.04], head: bad ? [0.14, 0, 0] : undefined},
      ]}
      extra={(k) => G(
        show(once('pnt', () => K.say3('Mak penat.\nMak perlukan\nbantuan.', {tail: 'left', em: 0.42})), k, aMak - 2, [1.25, 8.95, 0.6], 0.96, {out: aBukan - 6}),
        tick3('pk', k, aPerlu + 14, [3.0, 7.95, 1.2], true, bad ? 0.001 : 0.7),
        show(once('dgl', () => K.say3('Kamu ni\nmemang degil!', {tail: 'left', em: 0.46, bg: RED, fg: '#ffffff'})), k, aKamu - 3, [1.3, 9.0, 0.6], 0.92),
        tick3('px', k, aKamu + 16, [3.0, 8.15, 1.2], false, 0.76),
      )}
    />
  );
};

const Lima5: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTadi = at(p, 'Tadi Mak', 2.3), aMaaf = at(p, 'Mak minta maaf', 3.7), aLain = at(p, 'Lain kali', 4.8), aTenang = at(p, 'bertenang', 5.9), aItu = at(p, 'Itu bukan', 7.1), aContoh = at(p, 'contoh yang', 8.8);
  if (f >= aItu - 4) {
    const h = ease((f - aItu + 6) / 12);
    return (
      <Shot
        p={p}
        set="studioPink"
        push={1.02}
        cam={{x: 0, y: 7.05, h: 14.0, pitch: 1}}
        actors={[
          {preset: CAST.intan, x: -2.0, z: 0, yaw: 10, mood: [[0, 'smile'], [aItu + 8, 'joy']], pose: 'childShoulder', look: [0.03, -0.04]},
          {preset: CAST.harith, x: lerp(0.75, 0.02, h), z: 0.75, yaw: -38, mood: [[0, 'smile'], [aItu + 6, 'joy']], pose: 'hugFront'},
          {preset: CAST.aminah, x: 2.15, z: 0, yaw: -12, talk: true, mood: 'happy', pose: [[0, 'stop'], [aContoh - 6, 'thumbs']], flip: true},
        ]}
        extra={(k) => G(
          show(tag3('Bukan lemah', '#6157C5', 0.46), k, at(p, 'bukan lemah', 7.5), [0, 10.05, 0.6], 1, {out: aContoh - 10, bob: 0.03}),
          show(tag3('Contoh yang baik', '#2BB3A3', 0.46), k, aContoh, [0, 10.05, 0.6], 1, {bob: 0.03}),
          ...hearts('pl', k, aItu + 6, [[-0.45, 8.75, 0.4], [0.45, 7.95, 0.6]], 0.42),
        )}
      />
    );
  }
  const b = (key: string, s: string, k: number, a: number, out: number | undefined, em = 0.46) => show(once(`maaf|${key}`, () => K.say3(s, {tail: 'left', em})), k, a, [1.25, 8.95, 0.6], 0.96, {out});
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: 0, y: 6.95, h: 13.8, pitch: 2}}
      actors={[
        {preset: CAST.intan, x: -1.78, z: 0.2, yaw: 20, tilt: [5, 0], mood: [[0, 'sad'], [aLain, 'worried'], [aTenang, 'smile']], pose: [[0, 'childShoulder'], [aTadi - 4, 'explain2'], [aMaaf - 3, 'heart'], [aLain, 'explain2']], look: [0.04, -0.045], talk: [[aTadi - 2, aItu - 8]]},
        {preset: CAST.harith, x: 1.78, z: 1.1, yaw: -18, mood: [[0, 'sad'], [aMaaf, 'curious'], [aTenang, 'smile']], pose: [[0, 'clasp'], [aTenang + 6, 'heart']], look: [[0, [0, -0.04]], [aTadi, [-0.04, 0.04]]]},
      ]}
      extra={(k) => G(
        b('a', 'Tadi Mak\nmenjerit.', k, aTadi - 2, aMaaf - 6), b('b', 'Mak minta\nmaaf.', k, aMaaf - 1, aLain - 6, 0.52), b('c', 'Lain kali, Mak\nakan bertenang\ndahulu.', k, aLain - 1, undefined, 0.4),
      )}
    />
  );
};

const Bantuan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSukar = at(p, 'marah sukar', 1.5), aTakut = at(p, 'takut mencederakan', 3.2), aMurung = at(p, 'murung', 5.3), aMudah = at(p, 'Mudah marah', 6.9), aTanda = at(p, 'tanda kemurungan', 8.6);
  if (f >= aMudah - 4) {
    const r = Math.PI * pop(f, aTanda - 6, 16);
    return (
      <Shot
        p={p}
        set="studioBlue"
        push={1.03}
        cam={{x: 0, y: 8.2, h: 14.0, pitch: 1}}
        actors={[{preset: CAST.intan, x: 0, z: 0.5, mood: [[0, 'angry'], [aTanda - 5, 'sad']], pose: [[0, 'hips'], [aTanda - 6, 'hug']], look: [[0, [0, 0]], [aTanda, [0, -0.04]]]}]}
        extra={(k) => {
          const g = once('tukar', () => { const q = new THREE.Group(); const s = Q.emo3('sad', 1.0); s.rotation.y = Math.PI; const a = Q.emo3('angry', 1.02); q.add(a, s); return q; });
          const kids = g.children as THREE.Object3D[];
          kids[0].visible = r < Math.PI / 2;
          kids[1].visible = r >= Math.PI / 2;
          return G(show(g, k, aMudah - 1, [0, 10.6, 0.4], 0.94, {rot: [0, r, 0]}));
        }}
      >
        <Mid a={aTanda} y={1500}><Pill text="Boleh jadi tanda kemurungan" bg="#ffffff" color={C.navy} size={50} /></Mid>
      </Shot>
    );
  }
  const r = (k: number, i: number, icon: () => THREE.Object3D, label: string, a: number, s: number) => show(row3('bt', icon, label, {w: 3.7, h: 1.7, s, em: 0.36, dx: -0.12}), k, a, [1.56, 9.75 - i * 1.95, 0.4], 1, {seed: i, rot: [0, -0.08, 0]});
  return (
    <Shot
      p={p}
      set="studioRed"
      push={1.02}
      cam={{x: 0, y: 7.8, h: 13.6, pitch: 1}}
      actors={[{preset: CAST.aminah, x: -2.05, z: 0, yaw: 12, talk: true, mood: [[0, 'serious'], [aTakut, 'worried']], pose: [[0, 'explain2'], [aSukar - 4, 'present'], [aTakut - 4, 'heart'], [aMurung - 6, 'present']]}]}
      extra={(k) => G(
        r(k, 0, () => Q.emo3('angry'), 'Marah sukar\ndikawal', aSukar, 0.66),
        r(k, 1, () => Q.emo3('fear'), 'Takut\nmencederakan', aTakut, 0.66),
        r(k, 2, () => K.cloud3('#5F6CA8', false, true), 'Murung lebih\n2 minggu', aMurung - 1, 0.5),
      )}
    >
      <Mid a={at(p, 'Dapatkan', 0.1)} y={1500}><Pill text="DAPATKAN BANTUAN KALAU…" bg={C.yellow} color={C.navy} size={50} /></Mid>
    </Shot>
  );
};

const Kini: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBeg = at(p, 'siapkan beg', 1.1), aBila = at(p, 'Bila air', 3.2), aTumpah = at(p, 'tumpah lagi', 3.6), aNafas = at(p, 'dia tarik', 4.5), aHarith = at(p, 'dan Harith', 5.9), aHulur = at(p, 'hulurkan', 6.5);
  if (f < aBila - 3) {
    const u = ease((f - aBeg) / 22);
    return (
      <Shot
        p={p}
        set="bilikMalam"
        cam={{x: 0, y: 6.5, h: 13.0, pitch: 4}}
        actors={[
          {preset: CAST.intan, x: -1.55, z: -0.75, yaw: 14, mood: [[0, 'smile'], [aBeg + 14, 'happy']], pose: [[0, 'explain2'], [aBeg - 4, 'give']], look: [0.04, -0.05]},
          {preset: CAST.harithRumah, x: 1.75, z: -0.55, yaw: -14, mood: 'happy', pose: [[0, 'clasp'], [aBeg + 6, 'thumbs']], look: [-0.04, -0.03]},
        ]}
        extra={(k) => G(
          still(once('mjm', () => Q.table3(6.6, 2.6, 1.7, '#B07C9A')), [0, 0, 1.0]),
          still(once('begm', () => backpack('#4F8FE8', '#2F6BC2')), [0.28, 0.53, 0.25], 0.92, [0, Math.PI, 0]),
          still(once('bkm', () => K.book3(false)), [lerp(-0.85, 0.28, u), lerp(5.2, 3.9, u) + 0.9 * Math.sin(Math.PI * u), 1.5], 0.6 * (1 - 0.9 * ramp(k, aBeg + 18, 8)) + 0.001, [0, 0, 0.1 - 0.4 * u]),
          show(once('okb', () => K.check3()), k, aBeg + 26, [1.02, 2.95, 1.9], 0.6, {bob: 0}),
        )}
      />
    );
  }
  if (f < aNafas - 3) return <Meja p={p} id="t2" a={aTumpah - 3} actor={{preset: CAST.harith, x: -0.95, z: -0.75, yaw: 10, mood: [[0, 'smile'], [aTumpah, 'shock']], pose: [[0, 'explain2'], [aTumpah + 3, 'cheer']], look: [0.04, -0.05]}} />;
  const inh = f < aHarith ? Math.sin(clamp01((f - aNafas) / 40) * Math.PI) : 0;
  return (
    <Shot
      p={p}
      set="dapur"
      push={1.04}
      cam={{x: 0, y: 7.5, h: 13.6, pitch: 2}}
      actors={[
        {preset: CAST.intan, x: -1.6, y: 0.06 * inh, z: 0, yaw: [[0, 4], [aHarith, 18]], mood: [[0, 'neutral'], [aNafas + 4, 'calm'], [aHarith, 'smile'], [aHulur + 6, 'joy']], pose: [[0, 'clasp'], [aNafas + 2, 'heart'], [aHulur + 4, 'explain']], head: [-0.12 * inh, 0, 0], look: [[0, [0, 0]], [aHarith, [0.04, -0.04]]]},
        {preset: CAST.harith, x: 1.55, z: 1.0, yaw: [[0, -6], [aHarith, -34]], mood: [[0, 'worried'], [aHarith, 'smile'], [aHulur, 'joy']], pose: [[0, 'clasp'], [aHarith + 2, 'give']], hold: {R: f > aHarith + 6 ? still(once('kain', () => Q.cloth3()), [0, -0.55, 0.1], 0.9, [Math.PI / 2 + 0.25, 0, 0]) : null}, look: [-0.04, 0.03]},
      ]}
      extra={(k) => G(
        k < aHarith && still(once('ang4', () => K.wind3()), [lerp(1.0, -0.35, ease((k - aNafas) / 24)), 8.0, 1.2], 0.85 * Math.min(1, Math.max(0.001, (aHarith - k) / 10)), [0, Math.PI, 0]),
        ...hearts('kn', k, aHulur + 4, [[0.0, 9.6, 0.3], [0.95, 8.9, 0.5], [-0.2, 8.2, 0.9]], 0.44),
      )}
    />
  );
};

const Penutup: React.FC<SceneProps> = (p) => {
  const aSaya = at(p, 'Saya Doktor', 4.9);
  return (
    <Closing3D
      p={p}
      doctor="aminah"
      set="studioTeal"
      aSaya={aSaya}
      azPose={[[0, 'clasp'], [aSaya - 6, 'heart']]}
      lines={[
        {a: at(p, 'sempurna', 1.8), node: <Pill text="Tak perlu sempurna" bg="#ffffff" color={C.navy} size={54} />},
        {a: at(p, 'mahu mencuba', 3.3), node: <Pill text="Cukup mahu mencuba lagi" bg={C.yellow} color={C.navy} size={52} />},
      ]}
      friends={[
        {preset: CAST.intan, x: -2.55, z: -0.2, yaw: 12, mood: 'happy', pose: [[0, 'clasp'], [aSaya, 'heart']], flip: true},
        {preset: CAST.harith, x: 2.32, z: 2.2, yaw: -12, mood: 'joy', pose: [[0, 'clasp'], [aSaya, 'heart']]},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {intro: Intro, intan: Intan, tumpah: Tumpah, malam: Malam, marah: Marah, lima: Lima, satu: Satu, dua: Dua, tiga: Tiga, empat: Empat, lima5: Lima5, bantuan: Bantuan, kini: Kini, penutup: Penutup};
