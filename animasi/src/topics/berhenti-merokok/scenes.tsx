// VIDEO 01 25 Dis: berhenti merokok (Encik Zaki). Semua muka = avatar 3D yang dibina dengan kod.
import React from 'react';
import * as THREE from 'three';
import {Actor} from '../../avatar3d/actor';
import {CAST} from '../../avatar3d/cast';
import {clamp01, confetti, ease, G, lerp, once, P3, plaque, pop, pulse, ramp, show, Shot, smoke, still} from '../../avatar3d/kit3d';
import {runLegs, runPose} from '../../avatar3d/poses';
import {banSign, cigarette, heart, qmark} from '../../avatar3d/props';
import * as K from '../../avatar3d/props3';
import {put, rbox} from '../../avatar3d/sets';
import {text3} from '../../avatar3d/text3';
import {Stamp} from '../_kit/kit';
import {at, bar3, C, Closing3D, driveIn, Five3D, Mid, Name, Pill, row3, SceneProps, tag3, tick3, useCurrentFrame, water} from '../_kit3d/shared';

const GREEN = '#1E9E8C';
const SIT: Actor['legs'] = {R: {hip: 1.5, knee: 1.5, out: 0.1, foot: 0}, L: {hip: 1.5, knee: 1.5, out: 0.1, foot: 0}};
/** rokok menyala di bibir + asap (ruang kepala) */
const cigMouth = (key: string, f: number, k = 1): THREE.Object3D[] => [
  still(once(`cigM|${key}`, () => cigarette()), [0.36, -0.67, 1.46], 0.3 * k, [0, -0.7, -0.08]),
  smoke(`cigS|${key}`, f, [0.74, -0.6, 1.85], {n: 9, rise: 2.6, size: 0.24, color: '#F3F0FA', alpha: 0.85, drift: 0.55, k}),
];
const cigHand = (key: string) => still(once(`cigH|${key}`, () => cigarette()), [0.12, -0.82, 0.2], 0.3, [0.2, 0, -0.5]);
const vapeHand = (key: string) => still(once(`vpH|${key}`, () => K.vape3()), [0.02, -0.74, 0.3], 0.55, [Math.PI, 0, 0.35]);
const glassHand = (key: string) => still(once(`glH|${key}`, () => K.glass3()), [0.02, -0.55, 0.42], 0.62, [Math.PI, 0, 0.35]);

const Intro: React.FC<SceneProps> = (p) => {
  const f0 = useCurrentFrame();
  const aTiga = at(p, 'hari ketiga', 1.6), aTewas = at(p, 'dah tewas', 2.4), aItu = at(p, 'Itu bukan', 3.3), aLemah = at(p, 'anda lemah', 4.4);
  return (
    <Shot
      p={p}
      set="studio"
      cam={{x: 0, y: 8.35, h: 14.4, pitch: 2}}
      actors={[
        {preset: CAST.zaki, x: -1.85, yaw: [[0, 10], [aItu, 22]], mood: [[0, 'serious'], [aTewas, 'sad'], [aLemah, 'worried']], pose: [[0, 'azam'], [aTewas - 4, 'down']], wear: cigMouth('intro', f0), look: [[0, [0.02, 0.02]], [aTiga, [0.03, 0.05]], [aItu, [0.05, 0]]]},
        {preset: CAST.azren, x: 1.85, yaw: -10, talk: true, mood: [[0, 'worried'], [aItu, 'serious'], [aLemah, 'smile']], pose: [[0, 'explain2'], [aItu, 'stop'], [aLemah + 8, 'shoulder']], flip: true},
      ]}
      extra={(f) => {
        const lt = once('lighter', () => {
          const g = new THREE.Group();
          put(g, rbox(0.5, 0.95, 0.3, 0.09), K.M('#E4629F', 0.35), [0, 0, 0]);
          put(g, rbox(0.42, 0.22, 0.26, 0.05), K.M('#C9CDD8', 0.25, {metalness: 0.5}), [0, 0.56, 0]);
          const fl = put(g, K.lathe([[0, -0.3], [0.16, -0.18], [0.2, 0.02], [0.12, 0.3], [0, 0.62]]), K.F('#FFB02E'), [0, 0.98, 0], [0, 0, 0], false);
          const in2 = put(g, K.lathe([[0, -0.2], [0.08, -0.1], [0.1, 0.02], [0, 0.32]]), K.F('#FFF2B8'), [0, 0.94, 0.12], [0, 0, 0], false);
          g.userData.fl = [fl, in2];
          return g;
        });
        (lt.userData.fl as THREE.Object3D[]).forEach((o, i) => o.scale.set(1, 0.85 + 0.25 * Math.sin(f * 1.7 + i), 1));
        const day = (n: string, a: number, x: number, bad = false) =>
          show(once(`iday${n}`, () => K.dayCard(n, 'HARI', bad ? '#E5404B' : '#6157C5')), f, a, [x, 11.05, 0], 1.12, {rot: [0, 0, bad && f > aTewas ? 0.07 * Math.sin(f * 1.1) * Math.max(0, 1 - (f - aTewas) / 14) - 0.06 : 0], seed: x});
        return G(
          show(lt, f, 0, [-0.5, 6.62, 2.0], 0.62, {out: 26, bob: 0}),
          day('1', aTiga - 20, -2.05), day('2', aTiga - 9, 0), day('3', aTiga + 2, 2.05, true),
          tick3('i1', f, aTiga - 12, [-1.4, 10.45, 0.4]), tick3('i2', f, aTiga - 1, [0.65, 10.45, 0.4]), tick3('i3', f, aTewas, [2.7, 10.45, 0.4], false, 0.8),
        );
      }}
    />
  );
};

const Zaki: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTahun = at(p, 'Setiap tahun', 2.4), aAzam = at(p, 'dia berazam', 3.6), aBer = at(p, 'berhenti merokok', 4.3), aVape = at(p, 'tukar ke vape', 5.6), aTak = at(p, 'tak lepas', 7);
  const v = f >= aVape - 6;
  const kv = ramp(f, aVape + 14, 10);
  return (
    <Shot
      p={p}
      set="ruangSiang"
      push={1.03}
      camFrames={18}
      cam={[[0, {x: 0, y: 7.9, h: 13, pitch: 2}], [aTahun - 6, {x: 0, y: 8.45, h: 14.4, pitch: 2}], [aVape - 8, {x: 0.25, y: 8.0, h: 11.6, pitch: 2}]]}
      actors={[
        {
          preset: CAST.zaki, x: 0, z: 0.7, yaw: [[0, 0], [aVape, -8]], mood: [[0, 'happy'], [aAzam, 'serious'], [aVape, 'smile'], [aTak, 'sad']],
          pose: [[0, 'wave'], [aTahun, 'down'], [aAzam, 'azam'], [aVape - 2, 'sip'], [aTak + 4, 'offer']],
          hold: {R: v ? vapeHand('zaki') : null},
          wear: v ? [smoke('vapS', f, [0.85, -0.55, 1.3], {n: 11, rise: 3.2, size: 0.5, color: '#ffffff', alpha: 0.95, drift: 1.3, speed: 0.42, k: kv})] : [],
          head: f > aTak ? [0.1 * ramp(f, aTak, 10), 0, 0.05] : [0, 0, 0],
        },
      ]}
      extra={(k) => G(...['2024', '2025', '2026'].flatMap((y, i) => {
        const x = (i - 1) * 2.3;
        return [
          show(once(`yr${y}`, () => K.dayCard(y, 'AZAM', '#E4629F', 1.9, 1.62)), k, aTahun + 2 + i * 8, [x, 11.05, 0.4], 1.08, {out: aVape - 10, seed: i, rot: [0, 0, 0.04 * (i - 1)]}),
          show(once(`yrx${y}`, () => K.cross3()), k, aBer + i * 9, [x + 0.72, 10.45, 0.85], 0.82, {out: aVape - 10, bob: 0}),
        ];
      }))}
    >
      <Name a={4} text="Encik Zaki, 38 tahun" out={aVape - 10} />
    </Shot>
  );
};

const Malam: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTanya = at(p, 'anaknya bertanya', 0.9), aAyah = at(p, 'Ayah kenapa', 2.1), aBatuk = at(p, 'selalu batuk', 3.4), aDiam = at(p, 'Zaki terdiam', 4.4);
  const c = f > aTanya && f < aTanya + 34 ? Math.max(0, 1 - (f - aTanya) / 34) : 0;
  return (
    <Shot
      p={p}
      set="ruangMalam"
      push={1.03}
      camFrames={22}
      cam={[[0, {x: 0.1, y: 7.35, h: 13, pitch: 3}], [aDiam - 6, {x: -0.55, y: 6.95, h: 11, pitch: 3}]]}
      actors={[
        {
          preset: CAST.zaki, x: -1.0, z: -0.95, yaw: [[0, 0], [aAyah, 16], [aDiam, 4]], mood: [[0, 'tired'], [aTanya, 'pain'], [aAyah, 'worried'], [aDiam, 'sad']], pose: [[0, 'down'], [aTanya - 6, 'cough'], [aAyah + 14, 'down']],
          legs: SIT, noShadow: true, hold: {L: cigHand('malam')}, head: [0.16 * c * Math.abs(Math.sin(f * 0.62)) + 0.14 * ramp(f, aDiam, 14), 0, 0], tilt: [5 * c * Math.abs(Math.sin(f * 0.62)), 0],
        },
        {preset: CAST.anakZaki, x: 1.95, z: 1.0, yaw: [[0, -34], [aBatuk + 12, -28]], mood: [[0, 'curious'], [aTanya, 'worried'], [aDiam, 'sad']], pose: [[0, 'down'], [aAyah, 'shrug'], [aDiam, 'clasp']], talk: [[aAyah - 2, aDiam - 6]], look: [[0, [-0.04, 0.03]]]},
      ]}
      extra={(k) => G(
        smoke('malamS', k, [-2.55, 4.0, -0.3], {n: 8, rise: 3.4, size: 0.24, color: '#CFC9EA', alpha: 0.5, drift: 0.55}),
        show(once('sayMalam', () => K.say3('Kenapa ayah\nselalu batuk?', {tail: 'right', em: 0.52})), k, aAyah, [1.0, 9.35, 1.4], 1, {out: aDiam - 6}),
      )}
    />
  );
};

const Klinik: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aFaham = at(p, 'baru faham', 1.4), aCop = at(p, 'ketagih nikotin', 2.6), aRokok = at(p, 'dalam rokok', 4.2), aVape = at(p, 'kebanyakan vape', 5.6);
  const card = (key: string, icon: () => THREE.Object3D, label: string, s: number, pos: P3 = [0, 0.38, 0.45], rot: P3 = [0, 0, 0]) => plaque(`kl-${key}`, icon, label, {w: 3.2, h: 2.05, s, at: pos, rot, em: 0.5});
  return (
    <Shot
      p={p}
      set="klinik"
      push={1.03}
      cam={{x: 0, y: 9.3, h: 14.8, pitch: 2}}
      actors={[
        {preset: CAST.zaki, x: -1.75, z: 0.2, yaw: 16, mood: [[0, 'worried'], [aCop, 'shock'], [aRokok, 'worried']], pose: [[0, 'clasp'], [aCop + 10, 'chin']], flip: true},
        {preset: CAST.azren, x: 1.75, z: 0.2, yaw: -14, talk: true, mood: [[0, 'smile'], [aFaham, 'serious'], [aRokok, 'worried']], pose: [[0, 'clasp'], [aFaham, 'explain'], [aCop, 'explain2'], [aRokok, 'explain']]},
      ]}
      extra={(k) => G(
        show(card('rokok', () => cigarette(), 'Rokok', 0.6), k, aRokok, [-1.85, 11.85, 1.0], 1, {seed: 1}),
        show(card('vape', () => K.vape3(), 'Vape', 0.84, [0, 0.34, 0.45], [0, 0, -0.9]), k, aVape, [1.85, 11.85, 1.0], 1, {seed: 2}),
        show(tag3('ada nikotin'), k, aRokok + 9, [-1.85, 10.36, 1.35], 1, {seed: 1}),
        show(once('nk2', () => tag3('ada nikotin').clone()), k, aVape + 9, [1.85, 10.36, 1.35], 1, {seed: 2}),
      )}
    >
      {f < aRokok - 6 ? <Stamp f={f} a={aCop} top="DIAGNOSIS" big="KETAGIH NIKOTIN" bigSize={92} y={510} /> : null}
    </Shot>
  );
};
const Lima: React.FC<SceneProps> = (p) => <Five3D p={p} word="PERKARA" aFive={at(p, 'lima perkara', 0.4)} />;

const Satu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aHari = at(p, 'Tiga hari pertama', 0.7), aMarah = at(p, 'mudah marah', 3.2), aResah = at(p, 'resah', 4.2), aFokus = at(p, 'susah fokus', 5), aReda = at(p, 'Biasanya reda', 6.2), aMinggu = at(p, 'tiga hingga empat minggu', 7.2);
  const marah = ramp(f, aMarah, 8) * (1 - ramp(f, aResah - 2, 8));
  const resah = f >= aResah && f < aFokus ? 1 : 0;
  const x = resah ? 0.55 * Math.sin((f - aResah) * 0.42) : 0;
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: 0, y: 8.45, h: 14.4, pitch: 2}}
      actors={[
        {
          preset: CAST.zaki, x, z: 0.7, yaw: resah ? 26 * Math.cos((f - aResah) * 0.42) : 0,
          mood: [[0, 'worried'], [aMarah - 2, 'angry'], [aResah, 'worried'], [aFokus, 'tired'], [aReda, 'smile'], [aMinggu, 'happy']],
          pose: [[0, 'chin'], [aMarah - 4, 'hips'], [aResah - 2, 'headBoth'], [aFokus, 'head'], [aReda, 'heart'], [aMinggu + 6, 'thumbs']],
          flush: {color: '#E0342E', amount: 0.55 * marah},
          tilt: [0, marah * 1.2 * Math.sin(f * 1.9)],
          wear: marah > 0.02 ? [
            smoke('stL', f, [-1.35, 0.55, 0], {n: 4, rise: 1.5, size: 0.3, color: '#7F6FAE', alpha: 0.8, drift: 0.7, speed: 1.4, k: marah}),
            smoke('stR', f + 7, [1.35, 0.55, 0], {n: 4, rise: 1.5, size: 0.3, color: '#7F6FAE', alpha: 0.8, drift: 0.7, speed: 1.4, k: marah}),
          ] : [],
        },
      ]}
      extra={(k) => G(
        ...['1', '2', '3'].map((n, i) => show(once(`sday${n}`, () => K.dayCard(n, 'HARI', '#E5404B')), k, aHari + i * 8, [(i - 1) * 2.0, 11.2, 0.3], 1.08, {out: aReda - 4, seed: i})),
        show(once('sfok1', () => qmark('#E4629F')), k, aFokus, [-2.2, 9.1, 0.6], 0.62, {out: aReda - 4, rot: [0, 0.2, 0.2], seed: 1}),
        show(once('sfok2', () => qmark('#6157C5')), k, aFokus + 5, [2.25, 9.4, 0.6], 0.7, {out: aReda - 4, rot: [0, -0.2, -0.2], seed: 2}),
        show(once('sreda', () => {
          const g = new THREE.Group();
          put(g, rbox(6.3, 1.75, 0.28, 0.36), K.M('#ffffff', 0.6));
          const cal = K.monthCard('#2BB3A3', 20);
          still(cal, [-2.2, 0.02, 0.3], 0.72);
          const t = text3('3–4 minggu', 0.82, GREEN, {flat: true, depth: 0.04, maxW: 3.9});
          t.position.set(0.95, 0, 0.16);
          g.add(cal, t);
          return g;
        }), k, aMinggu - 4, [0, 11.0, 0.6], 1.05),
      )}
    />
  );
};

const Dua: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aOmbak = at(p, 'macam ombak', 1.8), aLalu = at(p, 'Biasanya berlalu', 2.8), aMin = at(p, 'tiga hingga lima minit', 3.6), aTang = at(p, 'Tangguhkan', 5.4), aAir = at(p, 'minum air', 6.2), aNafas = at(p, 'tarik nafas', 7), aLain = at(p, 'perkara lain', 8.2);
  // naik ke paras dada pada "ombak", surut menjelang akhir "minit"
  const lvl = lerp(-0.6, 6.5, ramp(f, 12, aOmbak - 2)) * (1 - 0.82 * ramp(f, aLalu + 4, aTang - aLalu - 6));
  const up = clamp01((lvl - 3.6) / 2.6);
  const pq = (k: number, key: string, icon: () => THREE.Object3D, label: string, a: number, x: number, y: number, s: number, dy = 0) =>
    show(plaque(`d2-${key}`, icon, label, {w: 2.1, h: 2.05, s, at: [0, 0.3 + dy, 0.45], em: 0.36}), k, a, [x, y, 0.9], 1, {seed: x + y, rot: [0, x > 0 ? -0.12 : 0.12, 0]});
  return (
    <Shot
      p={p}
      set="studioBlue"
      cam={{x: 0, y: 7.55, h: 13.2, pitch: 1}}
      actors={[
        {
          preset: CAST.zaki, x: 0, z: 0, scale: 0.95, yaw: up > 0.3 ? 5 * Math.sin(f / 9) : 0, tilt: [0, up * 3 * Math.sin(f / 11)],
          mood: [[0, 'worried'], [aOmbak - 10, 'shock'], [aLalu, 'worried'], [aMin, 'calm'], [aTang, 'smile'], [aAir, 'smile'], [aNafas, 'calm'], [aLain, 'happy']],
          pose: [[0, 'down'], [aOmbak - 12, 'headBoth'], [aLalu + 6, 'down'], [aTang, 'stop'], [aAir - 3, 'offer'], [aNafas - 2, 'heart'], [aLain, 'thumbs']],
          hold: {R: f >= aAir - 2 && f < aNafas - 2 ? glassHand('dua') : null},
          noShadow: lvl > 0.5,
        },
      ]}
      extra={(k) => {
        const clk = once('clkD', () => K.clock3('#F6C945'));
        K.setClock(clk, 12 + clamp01((k - aLalu) / Math.max(1, aTang - aLalu)) * (4.6 / 60) * 1.0);
        return G(
          water('back', k + 40, lvl + 0.35, -1.3, {color: '#1E6FD0', alpha: 0.75, amp: 0.4}),
          water('mid', k + 15, lvl + 0.05, 1.5, {color: '#2E9BEF', alpha: 0.5}),
          water('front', k, lvl - 0.5, 2.3, {color: '#58B9FF', alpha: 0.42, amp: 0.3}),
          show(clk, k, aLalu + 2, [2.3, 9.45, 1.0], 1.05, {out: aTang - 5}),
          show(tag3('3–5 minit', '#1E1A4A', 0.46), k, aMin, [2.12, 7.8, 1.6], 0.94, {out: aTang - 5}),
          pq(k, 'tangguh', () => K.hourglass3(), 'Tangguhkan', aTang, -2.3, 9.0, 0.68),
          pq(k, 'air', () => K.glass3(), 'Minum air', aAir, 2.3, 9.0, 0.82),
          pq(k, 'nafas', () => K.wind3(), 'Tarik nafas', aNafas, -2.3, 6.7, 0.8),
          pq(k, 'lain', () => K.ball3(), 'Perkara lain', aLain, 2.3, 6.7, 0.95),
        );
      }}
    />
  );
};

const Tiga: React.FC<SceneProps> = (p) => {
  const aJangan = at(p, 'Jangan harap', 0.6), aSem = at(p, 'semangat sahaja', 1.4), aKaun = at(p, 'Kaunseling', 2.6), aTamp = at(p, 'tampalan', 4.4), aGula = at(p, 'gula gula getah', 5.2), aPeluang = at(p, 'menambah peluang', 6.8);
  return (
    <Shot
      p={p}
      set="studioTeal"
      push={1.02}
      cam={{x: 0, y: 7.5, h: 12.8, pitch: 1}}
      actors={[{preset: CAST.azren, x: -1.95, yaw: 12, talk: true, mood: [[0, 'smile'], [aJangan, 'worried'], [aKaun, 'smile'], [aPeluang, 'happy']], pose: [[0, 'explain2'], [aJangan, 'stop'], [aKaun, 'present'], [aPeluang, 'thumbs']]}]}
      extra={(k) => {
        const bat = once('batT', () => {
          const g = new THREE.Group();
          const b = K.battery3();
          b.rotation.z = -Math.PI / 2;
          b.scale.setScalar(1.18);
          b.position.y = -0.18;
          const [t, t2] = ['SEMANGAT', 'PELUANG ANDA'].map((s) => text3(s, 0.46, '#ffffff', {flat: true, depth: 0.05, maxW: 3.1}));
          for (const o of [t, t2]) o.position.set(0, 0.86, 0.1);
          g.add(b, t, t2);
          g.userData.label = (up: boolean) => ((t.visible = !up), (t2.visible = up));
          g.userData.set = b.userData.set;
          return g;
        });
        const drain = lerp(1, 0.12, ramp(k, aSem - 4, 26));
        const lvl = lerp(drain, 1, ramp(k, aPeluang, 24));
        (bat.userData.set as (v: number) => void)(lvl);
        (bat.userData.label as (u: boolean) => void)(k >= aPeluang - 2);
        return G(
          show(bat, k, 8, [1.7, 9.6, 0.5], 0.9, {rot: [0, -0.1, 0.03 * Math.sin(k * 0.9) * (drain < 0.4 && k < aKaun ? 1 : 0)]}),
          show(row3('t3', () => K.chat3(), 'Kaunseling', {w: 3.5, h: 1.18, s: 0.54, em: 0.265}), k, aKaun, [1.6, 8.25, 0.4], 1, {seed: 1, rot: [0, -0.08, 0]}),
          show(row3('t3', () => K.patch3(), 'Tampalan\nnikotin', {w: 3.5, h: 1.18, s: 0.54, em: 0.265}), k, aTamp, [1.6, 6.95, 0.4], 1, {seed: 2, rot: [0, -0.08, 0]}),
          show(row3('t3', () => K.gum3(), 'Gula-gula\ngetah nikotin', {w: 3.5, h: 1.18, s: 0.5, em: 0.265}), k, aGula, [1.6, 5.65, 0.4], 1, {seed: 3, rot: [0, -0.08, 0]}),
        );
      }}
    />
  );
};

const Empat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPen = at(p, 'pencetus', 1.2), aKopi = at(p, 'Kopi', 2), aStres = at(p, 'stres', 2.6), aKawan = at(p, 'kawan yang merokok', 3.4), aTukar = at(p, 'Tukar rutin', 4.8), aKel = at(p, 'beritahu keluarga', 6), aTarikh = at(p, 'tarikh anda', 6.8);
  if (f < aTukar - 3) {
    const u = ease((f - aKawan + 10) / 16);
    return (
      <Shot
        p={p}
        set="ruangSiang"
        cam={[[0, {x: 0, y: 7.6, h: 12.8, pitch: 2}], [aKawan - 8, {x: 0.55, y: 7.6, h: 12.8, pitch: 2}]]}
        actors={[
          {preset: CAST.zaki, x: lerp(0, -0.85, u), z: 0.7, yaw: [[0, 0], [aKawan, 14]], mood: [[0, 'curious'], [aStres, 'worried'], [aKawan, 'serious']], pose: [[0, 'chin'], [aKawan + 2, 'stop']], look: [[0, [0, 0]], [aKopi, [-0.05, 0.04]], [aStres, [0.05, 0.04]], [aKawan, [0.05, 0]]]},
          {preset: CAST.kawan, x: lerp(6.6, 2.6, u), z: 0.2, yaw: -20, mood: 'smile', pose: 'offer', hold: {R: cigHand('kawan')}, wear: cigMouth('kawan', f), hide: f < aKawan - 12},
        ]}
        extra={(k) => G(
          show(plaque('e4', () => K.coffee3(), 'Kopi', {w: 2.1, h: 2.15, s: 0.85, at: [0, 0.32, 0.45], em: 0.44}), k, aKopi, [-2.28, 9.15, 0.8], 1, {seed: 1, rot: [0, 0.12, 0], out: aKawan - 12}),
          show(plaque('e4', () => K.cloud3(), 'Stres', {w: 2.1, h: 2.15, s: 0.72, at: [0, 0.42, 0.45], em: 0.44}), k, aStres, [2.28, 9.15, 0.8], 1, {seed: 2, rot: [0, -0.12, 0], out: aKawan - 12}),
          show(once('e4ban', () => banSign()), k, aKawan + 12, [1.15, 6.7, 2.4], 0.72, {seed: 3}),
        )}
      />
    );
  }
  const h = Math.abs(Math.sin((f - aTarikh) / 5)) * (f > aTarikh ? 0.35 : 0);
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: 0, y: 6.3, h: 14.5, pitch: 2}}
      actors={[
        {preset: CAST.zaki, x: -1.75, z: 0.6, yaw: 12, mood: [[0, 'smile'], [aKel, 'happy']], pose: [[0, 'explain'], [aKel, 'present']]},
        {preset: CAST.anakZaki, x: 2.0, z: 1.1, y: h, yaw: -14, mood: [[0, 'curious'], [aKel, 'happy'], [aTarikh, 'joy']], pose: [[0, 'down'], [aTarikh, 'cheer']], noShadow: h > 0.1},
      ]}
      extra={(k) => G(
        show(once('e4cy', () => K.cycle3()), k, aTukar, [1.75, 8.0, 0.6], 1.05, {spin: 0, rot: [0, 0, -k * 0.05], out: aKel - 6}),
        show(once('e4cal', () => K.monthCard('#E4629F', 4, 2.9, 2.5)), k, aKel - 2, [1.85, 8.25, 0.6], 1, {rot: [0, -0.1, 0.03]}),
      )}
    />
  );
};

const Lima5: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTer = at(p, 'Tergelincir', 0.5), aTak = at(p, 'tak bermakna gagal', 1.7), aRamai = at(p, 'Ramai orang', 3), aKali = at(p, 'beberapa kali', 4.2), aJaya = at(p, 'berjaya', 5.6);
  // tiga anak tangga; Zaki tergelincir di tangga pertama, bangun, kemudian melompat ke puncak
  const X = [-2.35, 0, 2.35], Y = [5.6, 6.18, 6.76];
  const hop = (a: number, i: number): [number, number] => {
    const u = clamp01((f - a) / 14);
    return [lerp(X[i], X[i + 1], ease(u)), lerp(Y[i], Y[i + 1], u) + 1.3 * Math.sin(Math.PI * u)];
  };
  const fall = ramp(f, aTer + 2, 9) * (1 - ramp(f, aTak + 8, 12));
  const [x, y] = f < aRamai + 4 ? [X[0], Y[0]] : f < aKali + 4 ? hop(aRamai + 4, 0) : hop(aKali + 4, 1);
  const win = f >= aJaya - 2;
  const hopY = win ? 0.35 * Math.abs(Math.sin((f - aJaya) / 5)) : 0;
  return (
    <Shot
      p={p}
      set="padang"
      push={1.02}
      cam={{x: 0, y: 7.7, h: 13.4, pitch: 1}}
      actors={[
        {
          preset: CAST.zaki, scale: 0.42, x: x - 0.1 * fall, y: y + hopY + 0.45 * Math.sin(Math.PI * clamp01((f - aTer - 1) / 8)) - 1.1 * fall, z: 0.9, noShadow: true, tilt: [-12 * fall, 0],
          yaw: [[0, 12], [aTer - 2, 48], [aTak + 14, 22], [aJaya - 4, 0]],
          mood: [[0, 'smile'], [aTer, 'shock'], [aTak - 4, 'pain'], [aTak + 10, 'serious'], [aJaya - 4, 'joy']],
          pose: [[0, 'down'], [aTer, 'headBoth'], [aTak + 10, 'azam'], [aJaya - 4, 'cheer']],
          legs: fall > 0.02 ? {R: {hip: 1.5 * fall, knee: 0.35 * fall, foot: 0.8}, L: {hip: 1.3 * fall, knee: 0.75 * fall, foot: 0.8}} : (f >= aRamai + 4 && f < aRamai + 18) || (f >= aKali + 4 && f < aKali + 18) ? runLegs(1.2, 0.8) : null,
        },
      ]}
      extra={(k) => {
        const st = once('steps', () => {
          const g = new THREE.Group();
          X.forEach((sx, i) => {
            put(g, rbox(2.28, Y[i], 2.4, 0.14), K.M(['#8E74E8', '#E4629F', '#F6C945'][i], 0.55), [sx, Y[i] / 2, 0.8]);
          });
          return g;
        });
        const u = [0, 1, 2].map((i) => show(tag3(`Cubaan ${i + 1}`, '#1E1A4A', 0.33), k, [2, aRamai + 14, aKali + 14][i], [X[i], Y[i] - 0.33, 2.12], 1, {bob: 0}));
        const cg = once('cigB', () => K.cigBroken());
        return G(
          st, ...u,
          show(cg, k, aTer - 2, [-1.5, 5.95, 2.3], 0.36, {out: aRamai + 6, rot: [0, 0, 0.12], bob: 0}),
          show(once('flagS', () => K.flag3('#E5404B')), k, 2, [3.35, 6.76, 0.2], 0.85, {bob: 0, rot: [0, Math.PI, 0]}),
          show(once('l5a', () => K.check3()), k, aTak + 2, [-1.15, 8.6, 1.4], 0.8, {out: aKali}),
          confetti('l5', k, aJaya, [2.0, 8.6, 1.6], 70),
        );
      }}
    />
  );
};

const Segera: React.FC<SceneProps> = (p) => {
  const aDada = at(p, 'sakit dada', 0.7), aNafas = at(p, 'sesak nafas', 1.6), aBatuk = at(p, 'batuk berdarah', 2.6), aRawat = at(p, 'dapatkan rawatan', 3.6);
  return (
    <Shot
      p={p}
      set="studioRed"
      cam={{x: 0, y: 7.2, h: 13.2, pitch: 1}}
      actors={[{preset: CAST.zaki, x: -1.75, yaw: 8, mood: [[0, 'worried'], [aDada - 2, 'pain'], [aNafas, 'shock'], [aBatuk, 'pain']], pose: [[0, 'down'], [aDada - 5, 'chest'], [aBatuk - 2, 'cough']], flush: {color: '#8fa3b8', amount: 0.18}}]}
      extra={(k) => G(
        pulse('dada', k, [-1.7, 5.55, 1.7], {r: 1.35, color: '#FFD0D6', k: ramp(k, aDada, 6) * (1 - ramp(k, aBatuk, 8))}),
        show(row3('sg', () => K.crackHeart(), 'Sakit\ndada', {w: 3.4, h: 1.24, s: 0.6, em: 0.35}), k, aDada, [1.7, 9.7, 0.4], 1, {seed: 1, rot: [0, -0.08, 0]}),
        show(row3('sg', () => K.lungs3(), 'Sesak\nnafas', {w: 3.4, h: 1.24, s: 0.52, em: 0.35}), k, aNafas, [1.7, 8.32, 0.4], 1, {seed: 2, rot: [0, -0.08, 0]}),
        show(row3('sg', () => K.tissue3(), 'Batuk\nberdarah', {w: 3.4, h: 1.24, s: 0.56, em: 0.35}), k, aBatuk, [1.7, 6.94, 0.4], 1, {seed: 3, rot: [0, -0.08, 0]}),
        driveIn(k, aRawat - 4, once('ambS', () => K.ambulance3()), [1.2, 3.5, 2.2], 0.78),
      )}
    >
      <Mid a={aRawat} y={1540}><Pill text="DAPATKAN RAWATAN SEGERA" bg={C.yellow} color={C.navy} size={56} /></Mid>
    </Shot>
  );
};

const Setahun: React.FC<SceneProps> = (p) => {
  const aRisiko = at(p, 'risiko serangan', 1.5), aSep = at(p, 'kira kira separuh', 3), aBan = at(p, 'berbanding perokok', 4);
  return (
    <Shot
      p={p}
      set="studioTeal"
      cam={{x: 0, y: 7.0, h: 12.8, pitch: 1}}
      actors={[{preset: CAST.azren, x: -2.0, yaw: 12, talk: true, mood: [[0, 'smile'], [aSep, 'happy']], pose: [[0, 'explain2'], [aRisiko, 'present'], [aBan, 'thumbs']]}]}
      extra={(k) => {
        const full = 5.4 * ramp(k, aRisiko - 8, 16);
        const half = lerp(full, 2.7, ramp(k, aSep - 6, 18));
        const beat = 1 + 0.09 * Math.max(0, Math.sin(k / 3.2));
        return G(
          show(once('stT', () => { const g = new THREE.Group(); const t = text3('Risiko serangan\njantung', 0.42, '#ffffff', {flat: true, depth: 0.05}); g.add(t); return g; }), k, aRisiko - 10, [1.52, 9.6, 0.3], 1, {bob: 0}),
          bar3('rokok', full, [0.72, 2.5, -0.9], '#E5404B', 1.3), bar3('henti', half, [2.5, 2.5, -0.9], '#3FD0A8', 1.3),
          show(once('sh1', () => heart('#FF6B7F')), k, aRisiko, [0.72, 2.5 + full + 0.62, 0.2], 0.62 * beat, {bob: 0}),
          show(once('sh2', () => heart('#7BE7C4')), k, aRisiko + 4, [2.5, 2.5 + half + 0.62, 0.2], 0.62, {bob: 0}),
          show(once('sl1', () => text3('Perokok', 0.37, '#ffffff', {flat: true, depth: 0.05})), k, aRisiko - 6, [0.72, 2.05, 0.5], 1, {bob: 0}),
          show(once('sl2', () => text3('1 tahun\nberhenti', 0.37, '#ffffff', {flat: true, depth: 0.05})), k, aRisiko - 2, [2.5, 1.85, 0.5], 1, {bob: 0}),
          show(once('ssep', () => text3('½', 1.3, '#1E1A4A', {depth: 0.12, bevel: 0.02, maxW: 1.1})), k, aSep + 4, [2.5, 3.85, -0.35], 1, {bob: 0}),
        );
      }}
    />
  );
};

const Pulih: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTarikh = at(p, 'pilih tarikh', 0.4), aMinta = at(p, 'minta bantuan doktor', 1.5), aTiga = at(p, 'Tiga bulan', 3), aAnak = at(p, 'bersama anaknya', 5.2);
  if (f < aTiga - 4) {
    return (
      <Shot
        p={p}
        set="klinik"
        cam={{x: 0, y: 8.4, h: 14, pitch: 2}}
        actors={[
          {preset: CAST.zaki, x: -1.8, z: 0.2, yaw: 14, mood: [[0, 'serious'], [aTarikh, 'smile'], [aMinta, 'happy']], pose: [[0, 'explain2'], [aMinta, 'heart']]},
          {preset: CAST.azren, x: 1.8, z: 0.2, yaw: -12, talk: true, mood: [[0, 'smile'], [aMinta, 'happy']], pose: [[0, 'clasp'], [aMinta, 'thumbs']], flip: true},
        ]}
        extra={(k) => G(show(once('pcal', () => K.monthCard('#2BB3A3', 4, 2.7, 2.2)), k, aTarikh - 6, [0, 10.75, 0.6], 1), tick3('pcal', k, aMinta, [1.3, 9.95, 1.0], true, 0.85))}
      />
    );
  }
  const t = (f - aTiga + 4) / 30;
  const x = -6 + 4.6 * t;
  const ph = t * 9.5;
  const cheer = ramp(f, aAnak + 6, 12);
  return (
    <Shot
      p={p}
      set="padang"
      push={1.05}
      cam={{x: x + 0.65, y: 6.5, h: 13.2, pitch: 3}}
      actors={[
        {preset: CAST.zaki, x: x - 1.15, z: 0, yaw: 42, mood: 'joy', pose: runPose(ph), legs: runLegs(ph)},
        {preset: CAST.anakZaki, x: x + 2.0 + 0.5 * Math.sin(t * 1.4), z: 0.9, yaw: 38 - 14 * cheer, mood: 'joy', pose: runPose(ph * 1.18 + 1.2), legs: runLegs(ph * 1.18 + 1.2)},
      ]}
      extra={(k) => G(
        ...[0, 1, 2, 3].map((i) => {
          const u = ((k + i * 9) % 24) / 24;
          return still(once(`dust${i}`, () => { const g = new THREE.Group(); put(g, K.sph(0.3), K.F('#EAF6D8', 0.7), [0, 0, 0], [0, 0, 0], false); return g; }), [x - 2.0 - 2.2 * u, 0.25 + 0.7 * u, 0.3 * (i % 2)], 0.35 + 0.8 * u * (1 - u) * 2);
        }),
        show(once('ph1', () => heart('#FF5C86')), k, aAnak, [x + 1.0, 9.1, 0.4], 0.8, {rot: [0, 0, 0.1]}),
        show(once('ph2', () => heart('#ffffff')), k, aAnak + 7, [x + 2.35, 8.7, 0.4], 0.5, {rot: [0, 0, -0.15], seed: 2}),
      )}
    />
  );
};

const Penutup: React.FC<SceneProps> = (p) => (
  <Closing3D
    p={p}
    set="studio"
    aSaya={at(p, 'Saya Doktor Azren', 3.4)}
    lines={[
      {a: at(p, 'jangan berhenti', 1.2), node: <Pill text="Jangan berhenti seorang diri" bg="#ffffff" color={C.navy} size={50} />},
      {a: at(p, 'Minta bantuan', 2.6), node: <Pill text="Minta bantuan" bg={C.yellow} color={C.navy} size={58} />},
    ]}
    friends={[
      {preset: CAST.zaki, x: -2.55, z: -0.2, yaw: 12, mood: 'happy', pose: 'heart', flip: true},
      {preset: CAST.anakZaki, x: 2.3, z: 2.6, yaw: -12, mood: 'joy', pose: [[0, 'down'], [at(p, 'Saya Doktor Azren', 3.4), 'cheer']]},
    ]}
  />
);

export const SCENES: Record<string, React.FC<SceneProps>> = {intro: Intro, zaki: Zaki, malam: Malam, klinik: Klinik, lima: Lima, satu: Satu, dua: Dua, tiga: Tiga, empat: Empat, lima5: Lima5, segera: Segera, setahun: Setahun, pulih: Pulih, penutup: Penutup};
