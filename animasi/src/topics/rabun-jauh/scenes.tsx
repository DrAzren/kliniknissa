// VIDEO 03 31 Dis: anak rabun jauh (Adik Alya, 9). Semua muka = avatar 3D yang dibina dengan kod.
import React from 'react';
import * as THREE from 'three';
import {Actor} from '../../avatar3d/actor';
import {CAST} from '../../avatar3d/cast';
import {confetti, ease, G, lerp, once, pop, ramp, plaque, show, Shot, still} from '../../avatar3d/kit3d';
import {qmark} from '../../avatar3d/props';
import * as K from '../../avatar3d/props3';
import * as Q from '../../avatar3d/props4';
import {text3} from '../../avatar3d/text3';
import {BOARD} from '../../avatar3d/world';
import {Stamp} from '../_kit/kit';
import {at, C, Closing3D, Five3D, Mid, Name, Pill, row3, SceneProps, tag3, tick3, useCurrentFrame} from '../_kit3d/shared';

const RED = '#E5404B', TEAL = '#2BB3A3', PINK = '#D9436F';
const SIT: Actor['legs'] = {R: {hip: 1.5, knee: 1.5, out: 0.1, foot: 0}, L: {hip: 1.5, knee: 1.5, out: 0.1, foot: 0}};
const KNEEL: Actor['legs'] = {R: {hip: 0.12, knee: 1.72, out: 0.12, foot: 0}, L: {hip: 0.12, knee: 1.72, out: 0.12, foot: 0}};
/** Tulisan pada papan putih bilik darjah. */
const papan = (key: string, s = '38 + 5', em = 1.45, dy = 0.45, dx = 0) =>
  once(`pp|${key}`, () => {
    const t = text3(s, em, '#2F62B8', {flat: true, depth: 0.01});
    t.position.set(BOARD.x + dx, BOARD.y + dy, BOARD.z + 0.08);
    const g = new THREE.Group();
    g.add(t);
    return g;
  });

const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAtau = at(p, 'atau duduk', 2.2), aMung = at(p, 'Mungkin', 4.3), aJelas = at(p, 'dengan jelas', 5.4);
  if (f < aAtau - 3)
    return (
      <Shot
        p={p}
        set="ruangSiang"
        push={1.08}
        cam={{x: 0, y: 6.5, h: 11.6, pitch: 1}}
        actors={[
          {preset: CAST.alya, x: -1.0, z: 1.3, yaw: 6, mood: 'squint', pose: 'clasp', tilt: [5, 0], look: [0.01, 0]},
          {preset: CAST.aminah, x: 1.72, z: 0.15, yaw: -14, talk: true, mood: 'curious', pose: 'chin', flip: true, look: [-0.02, -0.01]},
        ]}
      />
    );
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: -0.2, y: 6.2, h: 12.2, pitch: 3}}
      actors={[
        {preset: CAST.alya, x: 0.2, y: -1.14, z: 1.1, yaw: -56, tilt: [9, 0], mood: 'squint', pose: 'clasp', legs: KNEEL, look: [-0.02, 0]},
        {preset: CAST.aminah, x: 2.05, z: 0.1, yaw: -10, talk: true, mood: [[0, 'worried'], [aMung, 'curious']], pose: [[0, 'explain2'], [aMung - 3, 'chin']], flip: true, look: [[0, [-0.05, -0.04]], [aMung, [0, 0]]]},
      ]}
      extra={(k) => G(
        still(once('tv', () => Q.tv3()), [-2.05, 0, 0.0], 1.06, [0, 0.86, 0]),
        show(once('q1', () => qmark('#F6C945')), k, aMung, [0.25, 7.15, 1.0], 0.95, {rot: [0, -0.1, 0.08]}),
        show(once('q2', () => qmark('#ffffff')), k, aJelas, [-0.75, 6.75, 1.0], 0.62, {seed: 2, rot: [0, 0.1, -0.12]}),
      )}
    />
  );
};

const Alya: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKata = at(p, 'Kata cikgu', 2), aSalah = at(p, 'salah salin', 3.6), aIbu = at(p, 'Ibunya', 4.9), aTak = at(p, 'tak fokus', 5.9);
  if (f < aKata - 3)
    return (
      <Shot p={p} set="kelas" cam={{x: 0, y: 5.7, h: 10.8, pitch: 2}} actors={[{preset: CAST.alyaSek, x: 0.1, z: 0.8, yaw: 4, mood: 'happy', pose: 'wave'}]} extra={() => papan('a')}>
        <Name a={3} text="Adik Alya, 9 tahun" />
      </Shot>
    );
  if (f < aIbu - 3)
    return (
      <Shot
        p={p}
        set="kelas"
        push={1.03}
        cam={{x: 0, y: 6.3, h: 12.6, pitch: 3}}
        actors={[
          {preset: CAST.cikgu, x: 2.5, z: -2.4, yaw: -20, mood: [[0, 'smile'], [aSalah, 'worried']], pose: [[0, 'point'], [aSalah, 'chin']], flip: true, look: [-0.03, -0.03]},
          {preset: CAST.alyaSek, x: -1.6, y: -0.55, z: 0.5, yaw: 8, mood: [[0, 'squint'], [aSalah + 6, 'worried']], pose: 'clasp', legs: SIT, noShadow: true, look: [[0, [0.03, 0.03]], [aSalah, [0.03, -0.04]]]},
        ]}
        extra={(k) => G(
          papan('b', '38 + 5', 1.2, 0.55, -0.95),
          still(once('kr', () => Q.chair3()), [-1.6, 0, 0.35]),
          still(once('mj', () => Q.desk3(true)), [-1.6, 0, 1.75]),
          show(once('ms', () => Q.page3('36 + 5', 3.0, 2.0, '#1E1A4A', 0.76)), k, aSalah - 5, [1.25, 4.15, 2.2], 1, {rot: [0, -0.1, -0.05]}),
          show(once('sx', () => K.cross3()), k, aSalah + 9, [2.5, 3.35, 2.7], 0.85, {bob: 0}),
        )}
      />
    );
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: 0, y: 6.9, h: 13.4, pitch: 2}}
      actors={[
        {preset: CAST.ibuAlya, x: -1.6, z: 0, yaw: 16, mood: [[0, 'worried'], [aTak, 'tired']], pose: [[0, 'chin'], [aTak - 4, 'hips']], look: [0.04, -0.04]},
        {preset: CAST.alya, x: 1.55, z: 1.0, yaw: 10, mood: 'squint', pose: 'clasp', look: [0.05, 0.02]},
      ]}
      extra={(k) => G(show(once('tf', () => K.say3('Tak fokus?', {tail: 'left', em: 0.56})), k, aTak - 8, [1.2, 9.25, 0.4], 1))}
    />
  );
};

const Kabur: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTanya = at(p, 'bertanya', 1.7), aMak = at(p, 'Mak', 2.5), aTulis = at(p, 'tulisan', 3.1), aKabur = at(p, 'kabur', 5.3);
  if (f < aTulis - 3)
    return (
      <Shot
        p={p}
        set="ruangSiang"
        cam={{x: 0, y: 6.6, h: 12.6, pitch: 2}}
        actors={[
          {preset: CAST.alya, x: -1.4, z: 1.1, yaw: 26, mood: [[0, 'neutral'], [aTanya, 'curious']], pose: [[0, 'clasp'], [aMak - 6, 'explain2']], look: [0.03, 0.045], head: [-0.12, 0, 0], talk: [[aMak - 2, aTulis]]},
          {preset: CAST.ibuAlya, x: 1.45, z: 0, yaw: -18, mood: [[0, 'smile'], [aMak, 'curious']], pose: 'clasp', look: [-0.04, -0.045], head: [0.08, 0, 0]},
        ]}
        extra={(k) => G(show(once('mk', () => K.say3('Mak...', {tail: 'left', em: 0.62})), k, aMak - 2, [-1.15, 8.25, 0.8], 0.92))}
      />
    );
  const b = lerp(5, 17, ramp(f, aKabur - 10, 16));
  return (
    <Shot
      p={p}
      set="kelas"
      push={1.05}
      cam={{x: -0.1, y: 6.9, h: 10.6, pitch: 1}}
      style={{filter: `blur(${b.toFixed(1)}px)`, transform: 'scale(1.06)'}}
      actors={[{preset: CAST.cikgu, x: 2.55, z: -2.8, yaw: -20, mood: 'smile', pose: 'point', flip: true}]}
      extra={() => papan('c', '38 + 5', 1.25, 0.4, -0.75)}
    />
  );
};

const Ujian: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAlya = at(p, 'Alya rabun', 2.3), aDekat = at(p, 'Yang dekat', 4.8), aJelas = at(p, 'jelas', 5.6), aJauh = at(p, 'yang jauh', 6.2), aKabur = at(p, 'kabur', 7);
  if (f < aDekat - 3)
    return (
      <Shot
        p={p}
        set="matauji"
        cam={[[0, {x: 0.15, y: 6.5, h: 12.8, pitch: 2}], [aAlya - 6, {x: 0.15, y: 8.05, h: 14.0, pitch: 2}]]}
        camFrames={18}
        actors={[
          {preset: CAST.alya, x: 0.05, z: 1.2, yaw: -4, mood: [[0, 'curious'], [aAlya, 'smile']], pose: 'coverEye', hold: {R: still(once('oc', () => Q.occluder3()), [0, 0, 0], 0.9, [Math.PI, 0, 0])}},
          {preset: CAST.aminah, x: 2.3, z: -0.8, yaw: -16, talk: true, mood: 'smile', pose: [[0, 'point'], [aAlya, 'explain2']], flip: true, look: [[0, [-0.05, 0]], [aAlya, [0, 0]]]},
        ]}
      >
        <Stamp f={f} a={aAlya + 8} top="KEPUTUSAN UJIAN" big="RABUN JAUH" sub="(miopia)" bigSize={104} y={486} />
      </Shot>
    );
  return (
    <Shot
      p={p}
      set="studioTeal"
      push={1.02}
      cam={{x: 0, y: 7.4, h: 13.6, pitch: 1}}
      actors={[{preset: CAST.alya, x: 0, z: 0.6, mood: [[0, 'smile'], [aJauh, 'squint']], pose: [[0, 'explain2'], [aJauh, 'shrug']], look: [[0, [-0.04, 0.04]], [aJauh, [0.04, 0.04]]]}]}
      extra={(k) => G(
        show(once('vd', () => Q.viewCard('dekat')), k, aDekat - 1, [-1.88, 9.4, 0.2], 0.96, {seed: 1, rot: [0, 0.08, 0.02]}),
        show(tag3('Dekat jelas', TEAL, 0.42), k, aJelas - 2, [-1.92, 7.72, 0.8], 1, {seed: 1, bob: 0.03}),
        show(once('vj', () => Q.viewCard('jauh', 13)), k, aJauh - 1, [1.88, 9.4, 0.2], 0.96, {seed: 2, rot: [0, -0.08, -0.02]}),
        show(tag3('Jauh kabur', RED, 0.42), k, aKabur - 2, [1.92, 7.72, 0.8], 1, {seed: 2, bob: 0.03}),
      )}
    />
  );
};

const Lima: React.FC<SceneProps> = (p) => <Five3D p={p} word="PERKARA" set="studio" doctor="aminah" aFive={at(p, 'lima perkara', 0.3)} />;

const Satu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJar = at(p, 'jarang mengadu', 1.1), aSangka = at(p, 'Dia sangka', 2.3), aSemua = at(p, 'semua orang', 2.9), aHati = at(p, 'Perhatikan', 4.7), aSakit = at(p, 'sakit kepala', 6), aGosok = at(p, 'gosok mata', 7.1), aDuduk = at(p, 'duduk dekat', 8.3);
  if (f < aHati - 3)
    return (
      <Shot
        p={p}
        set="studioTeal"
        cam={{x: 0, y: 7.0, h: 13.6, pitch: 1}}
        actors={[{preset: CAST.alya, x: 0, z: 0.6, mood: [[0, 'smile'], [aJar - 4, 'neutral'], [aSangka, 'curious']], pose: [[0, 'clasp'], [aSemua - 6, 'shrug']], look: [[0, [0, 0]], [aJar, [0.05, -0.02]], [aSangka, [0, 0.045]]]}]}
        extra={(k) => G(
          show(once('dm', () => K.say3('. . .', {tail: 'left', em: 0.66})), k, aJar - 3, [1.75, 7.9, 0.6], 0.95, {out: aSangka - 6}),
          show(once('vs', () => Q.viewCard('jauh', 13)), k, aSangka, [0, 9.3, 0.2], 1.0, {seed: 1}),
          show(tag3('Semua nampak begini?', '#6157C5', 0.4), k, aSemua, [0, 7.5, 0.9], 1, {bob: 0.03}),
        )}
      />
    );
  const o = {w: 2.18, h: 2.3, em: 0.31};
  return (
    <Shot
      p={p}
      set="studioPink"
      push={1.02}
      cam={{x: 0, y: 6.85, h: 13.4, pitch: 1}}
      actors={[{
        preset: CAST.alya, x: 0, z: 0.6,
        mood: [[0, 'neutral'], [aSakit - 5, 'pain'], [aGosok - 5, 'tired'], [aDuduk - 5, 'squint']],
        pose: [[0, 'clasp'], [aSakit - 6, 'ears'], [aGosok - 6, 'rubEyes'], [aDuduk - 6, 'clasp']],
      }]}
      extra={(k) => G(
        show(plaque('td', () => Q.pening3(), 'Sakit kepala', {...o, s: 0.92, at: [0, 0.26, 0.42]}), k, aSakit - 2, [-2.38, 8.7, 0.4], 1, {seed: 1, rot: [0, 0.1, 0]}),
        show(plaque('td', () => Q.eye3(), 'Gosok mata', {...o, s: 1.18, at: [0, 0.34, 0.42]}), k, aGosok - 2, [0, 8.7, 0.4], 1, {seed: 2}),
        show(plaque('td', () => Q.tablet3(), 'Dekat skrin', {...o, s: 0.72, at: [0, 0.34, 0.36]}), k, aDuduk - 2, [2.38, 8.7, 0.4], 1, {seed: 3, rot: [0, -0.1, 0]}),
        show(once('tbh', () => Q.tablet3()), k, aDuduk - 3, [0, 4.42, 2.7], 0.92, {bob: 0, rot: [0.16, Math.PI, 0]}),
      )}
    />
  );
};

const Dua: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aCer = at(p, 'Cermin mata tak', 0.7), aTak = at(p, 'tak merosakkan', 1.5), aBetul = at(p, 'mata yang betul', 3.3), aTeruk = at(p, 'tak menjadikan', 4.2);
  const u = ease((f - aCer - 8) / 9);
  const on = u >= 1;
  return (
    <Shot
      p={p}
      set="studioBlue"
      push={1.03}
      cam={{x: 0, y: 7.0, h: 13.4, pitch: 1}}
      actors={[
        {preset: CAST.aminah, x: -1.85, z: 0, yaw: 10, talk: true, mood: [[0, 'smile'], [aTak, 'serious'], [aBetul, 'happy']], pose: [[0, 'explain2'], [aTak - 4, 'stop'], [aBetul - 2, 'explain2'], [aTeruk + 10, 'thumbs']]},
        {preset: on ? CAST.alyaKaca : CAST.alya, x: 1.6, z: 1.0, yaw: -4, mood: [[0, 'curious'], [aCer + 14, 'joy'], [aCer + 40, 'happy']], pose: [[0, 'clasp'], [aCer + 14, 'cheer'], [aCer + 42, 'heart']]},
      ]}
      extra={(k) => {
        const g = once('km', () => K.glasses3(PINK));
        const a = pop(k, aCer - 3);
        still(g, [1.6, lerp(8.5, 5.45, u), lerp(1.2, 2.55, u)], Math.max(0.001, a * lerp(1.0, 0.62, u)), [0, 0.12 * Math.sin(k * 0.2) * (1 - u), 0]);
        g.visible = !on && a > 0.01;
        const s = pop(k, aTeruk);
        return G(
          g,
          show(once('mt', () => K.say3('Rosakkan\nmata?', {em: 0.5, bg: RED, fg: '#ffffff', tail: 'left'})), k, aTak - 2, [1.5, 9.0, 0.4], 0.98, {out: aBetul - 8}),
          tick3('mx', k, aTak + 14, [2.85, 8.2, 1.1], false, f > aBetul - 8 ? 0.001 : 0.82),
          show(tag3('Cermin mata yang betul', TEAL, 0.36), k, aBetul - 2, [0.3, 9.92, 0.5], 1, {bob: 0.03}),
          show(row3('rt', () => K.arrowUp3(RED), 'Rabun makin\nteruk', {w: 3.5, h: 1.5, s: 0.62, em: 0.38}), k, aTeruk, [1.42, 8.25, 0.4], 1, {seed: 1}),
          s > 0 && tick3('rx', k, aTeruk + 14, [3.02, 7.65, 1.1], false, 0.7),
        );
      }}
    />
  );
};

const Tiga: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJam = at(p, 'dua jam', 2.7), aBoleh = at(p, 'boleh membantu', 4.1);
  // bola dilambung berulang antara dua kawan
  const T = 26, n = Math.floor(f / T), u = (f % T) / T, dir = n % 2 ? -1 : 1;
  const bx = lerp(-0.75 * dir, 0.95 * dir, u) + 0.1, by = 3.9 + 2.5 * 4 * u * (1 - u);
  const hop = (s: number) => 0.22 * Math.max(0, Math.sin(((f % T) / T) * Math.PI * 2 + s));
  return (
    <Shot
      p={p}
      set="padang"
      push={1.03}
      cam={{x: 0, y: 6.4, h: 13.2, pitch: 3}}
      actors={[
        {preset: CAST.alyaKaca, x: -1.95, y: hop(0), z: 0.7, yaw: 26, mood: 'joy', pose: 'cheer', look: [0.04, 0.03]},
        {preset: CAST.kawanAlya, x: 2.0, y: hop(Math.PI), z: 0.7, yaw: -26, mood: 'joy', pose: 'cheer', look: [-0.04, 0.03]},
      ]}
      extra={(k) => G(
        still(once('bl', () => K.ball3()), [bx, by, 1.0], 0.72, [f * 0.12, f * 0.08, 0]),
        show(once('mth', () => Q.sun3(true)), k, 2, [-2.3, 8.75, -1.2], 0.86, {rot: [0, 0, 0.05 * Math.sin(k * 0.1)]}),
        show(row3('jm', () => K.setClock(K.clock3(PINK), 5), '2 jam\nsehari', {w: 3.3, h: 1.7, s: 0.62, em: 0.5}), k, aJam - 2, [1.45, 8.75, 0.3], 1, {seed: 1, rot: [0, -0.06, 0], out: aBoleh - 5}),
        show(row3('pr', () => Q.shield3(), 'Boleh kurangkan\nrisiko rabun', {w: 4.4, h: 1.65, s: 0.5, em: 0.4, dx: -0.12}), k, aBoleh, [0.98, 8.75, 0.5], 1, {seed: 2, rot: [0, -0.05, 0]}),
      )}
    />
  );
};

const Empat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aRehat = at(p, 'Rehatkan mata', 0.6), a20 = at(p, 'dua puluh minit', 2.3), aSkrin = at(p, 'tengok skrin', 3.9), aJauh = at(p, 'pandang jauh', 4.8), aSaat = at(p, 'dua puluh saat', 6.5);
  if (f < aJauh - 3) {
    const jam = 4 + (20 / 60) * ramp(f, a20 - 4, 40);
    return (
      <Shot
        p={p}
        set="ruangSiang"
        push={1.03}
        cam={{x: 0, y: 5.95, h: 14.0, pitch: 3}}
        actors={[
          {preset: CAST.alyaKaca, x: -1.55, y: -0.4, z: 0.5, yaw: 6, mood: [[0, 'smile'], [aRehat, 'calm'], [a20 - 8, 'neutral'], [aSkrin, 'tired']], pose: 'clasp', legs: SIT, noShadow: true, look: [[0, [0, 0]], [a20 - 8, [0.01, -0.045]]], head: [0.12 * ramp(f, a20 - 10, 10), 0, 0]},
          {preset: CAST.aminah, x: 2.05, z: -0.2, yaw: -12, talk: true, mood: 'smile', pose: [[0, 'heart'], [a20 - 4, 'explain2']], flip: true, look: [-0.02, 0]},
        ]}
        extra={(k) => G(
          still(once('kr4', () => Q.chair3('#B07C9A')), [-1.55, 0, 0.35]),
          still(once('mj4', () => Q.desk3(false)), [-1.55, 0, 1.75]),
          show(once('bk4', () => K.book3(false)), k, a20 - 8, [-1.5, 3.2, 2.45], 0.72, {bob: 0, rot: [-0.75, 0, 0.04], out: aSkrin - 8}),
          show(once('tb4', () => Q.tablet3()), k, aSkrin - 3, [-1.5, 3.2, 2.45], 0.8, {bob: 0, rot: [-0.8, 0, 0.05]}),
          show(K.setClock(once('jm4', () => K.clock3('#8E74E8')), jam), k, a20 - 5, [-1.75, 8.6, 0.3], 0.92, {rot: [0, 0.08, 0]}),
          show(tag3('20 minit', '#6157C5', 0.46), k, a20, [-1.75, 7.2, 0.8], 1, {bob: 0.03}),
        )}
      />
    );
  }
  return (
    <Shot
      p={p}
      set="jalanSiang"
      push={1.05}
      cam={{x: 0, y: 6.3, h: 12.8, pitch: 3}}
      actors={[{preset: CAST.alyaKaca, x: -1.75, z: 1.1, yaw: 38, mood: [[0, 'smile'], [aJauh + 24, 'happy']], pose: 'hips', look: [0.05, 0.02]}]}
      extra={(k) => {
        const g = 0.12 * Math.sin(k * 0.22);
        return G(
          show(once('pj', () => { const q = new THREE.Group(); q.add(still(K.arrowUp3('#F6C945'), [0, 0, 0], 1, [0, 0, -Math.PI / 2])); return q; }), k, aJauh + 6, [1.2 + g, 5.6, 0.6], 1.0, {bob: 0, rot: [0, 0.35, 0.05]}),
          show(tag3('Pandang jauh', TEAL, 0.46), k, aJauh, [1.05, 8.25, 0.4], 1, {bob: 0.03, out: aSaat - 6}),
          show(row3('st', () => K.setClock(K.clock3(PINK), 0.33), '20 saat', {w: 3.7, h: 1.6, s: 0.6, em: 0.56}), k, aSaat - 1, [1.0, 8.1, 0.4], 1),
        );
      }}
    />
  );
};

const Lima5: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSeb = at(p, 'sebelum masuk', 1.5), aSet = at(p, 'setiap tahun', 3.3), aRab = at(p, 'Rabun boleh', 4.5), aTam = at(p, 'bertambah', 5.2), aBes = at(p, 'ketika anak', 5.8), aKan = at(p, 'Ada kanta', 7.4), aTit = at(p, 'ubat titis', 8.2), aLam = at(p, 'boleh memperlahankannya', 9.4);
  if (f < aRab - 3)
    return (
      <Shot
        p={p}
        set="matauji"
        push={1.02}
        cam={{x: 0, y: 6.7, h: 13.2, pitch: 2}}
        actors={[{preset: CAST.alyaKaca, x: -1.75, z: 1.2, yaw: 6, mood: [[0, 'smile'], [aSet, 'happy']], pose: [[0, 'coverEye'], [aSet - 4, 'thumbs']], hold: {R: f < aSet - 4 ? still(once('oc5', () => Q.occluder3()), [0, 0, 0], 0.9, [Math.PI, 0, 0]) : null}}]}
        extra={(k) => G(
          show(row3('pk', () => K.school3(), 'Sebelum\nmasuk sekolah', {w: 4.0, h: 1.75, s: 0.42, em: 0.36, dx: -0.14}), k, aSeb - 2, [1.45, 9.05, 0.3], 1, {seed: 1, rot: [0, -0.06, 0]}),
          show(row3('pk', () => K.cycle3(TEAL), 'Setiap\ntahun', {w: 4.0, h: 1.75, s: 0.62, em: 0.48}), k, aSet - 2, [1.45, 6.95, 0.3], 1, {seed: 2, rot: [0, -0.06, 0]}),
          tick3('p1', k, aSeb + 16, [3.12, 8.25, 1.0], true, 0.62),
          tick3('p2', k, aSet + 14, [3.12, 6.15, 1.0], true, 0.62),
        )}
      />
    );
  if (f < aKan - 3) {
    const S = [0.72, 0.86, 1.0], A = [aRab - 4, aTam - 4, aBes - 2], X = [-2.4, -0.08, 2.4];
    return (
      <Shot
        p={p}
        set="studio"
        push={1.02}
        cam={{x: 0, y: 6.0, h: 13.6, pitch: 1}}
        actors={S.map((s, i) => ({preset: CAST.alya, x: X[i], z: 0.5, scale: s * Math.max(0.001, pop(f, A[i], 9)), mood: 'squint' as const, pose: 'clasp' as const, seed: i * 7, noShadow: true}))}
        extra={(k) => G(
          ...S.map((s, i) => show(once(`vb${i}`, () => Q.viewCard('jauh', [5, 11, 20][i], 2.1, 1.6)), k, A[i] + 6, [X[i], 7.05 * s + 1.12, 0.3], 1, {seed: i, bob: 0.03})),
        )}
      />
    );
  }
  return (
    <Shot
      p={p}
      set="studioBlue"
      push={1.02}
      cam={{x: 0, y: 7.5, h: 13.4, pitch: 1}}
      actors={[{preset: CAST.aminah, x: -1.95, z: 0, yaw: 12, talk: true, mood: [[0, 'smile'], [aLam, 'happy']], pose: [[0, 'explain2'], [aKan + 4, 'present'], [aLam - 2, 'heart']]}]}
      extra={(k) => {
        const d = once('tts', () => Q.eyeDrop3());
        const u = ((k - aTit) / 26) % 1;
        const dr = d.userData.drop as THREE.Object3D;
        dr.position.y = lerp(-0.62, -1.15, ease(u));
        dr.scale.setScalar(u < 0.85 ? 1 : 0.001);
        return G(
          show(row3('kt', () => Q.lens3(), 'Kanta\nkhas', {w: 3.5, h: 1.95, s: 0.82, em: 0.5}), k, aKan - 1, [1.5, 9.45, 0.3], 1, {seed: 1, rot: [0, -0.08, 0]}),
          show(row3('kt', () => d, 'Ubat titis\nkhas', {w: 3.5, h: 1.95, s: 0.72, em: 0.46, dy: 0.1, dx: -0.06}), k, aTit - 1, [1.5, 7.2, 0.3], 1, {seed: 2, rot: [0, -0.08, 0]}),
          show(tag3('Boleh perlahankan\nrabun', TEAL, 0.35), k, aLam, [1.45, 5.35, 0.9], 1, {bob: 0.03}),
        );
      }}
    />
  );
};

/** Gambar mata dengan label di bawahnya, seperti foto cetak. */
const foto = (kind: 'putih' | 'juling', label: string) =>
  once(`ft|${kind}`, () => {
    const g = Q.photo3(still(Q.eyes3(kind), [0, 0, 0], 0.98), 3.2, 2.75);
    const t = text3(label, 0.36, '#1E1A4A', {flat: true, depth: 0.02});
    t.position.set(0, -1.07, 0.1);
    const o = new THREE.Group();
    o.add(g, t);
    return o;
  });
const Segera: React.FC<SceneProps> = (p) => {
  const aPutih = at(p, 'nampak putih', 1), aJul = at(p, 'matanya juling', 3), aBawa = at(p, 'bawa dia', 3.9), aJangan = at(p, 'Jangan tunggu', 5.4);
  return (
    <Shot
      p={p}
      set="studioRed"
      push={1.02}
      cam={{x: 0, y: 7.8, h: 13.6, pitch: 1}}
      actors={[{preset: CAST.aminah, x: -2.05, z: 0, yaw: 12, talk: true, mood: [[0, 'serious'], [aJangan, 'worried']], pose: [[0, 'stop'], [aPutih - 4, 'present'], [aBawa, 'explain2'], [aJangan - 3, 'stop']]}]}
      extra={(k) => G(
        show(foto('putih', 'Nampak putih'), k, aPutih - 3, [1.55, 9.35, 0.3], 1, {seed: 1, rot: [0, -0.08, 0.03]}),
        show(foto('juling', 'Juling'), k, aJul - 3, [1.55, 6.35, 0.4], 1, {seed: 2, rot: [0, -0.08, -0.03]}),
      )}
    >
      <Mid a={at(p, 'jumpa doktor', 4.5)} y={1500} out={aJangan - 5}><Pill text="JUMPA DOKTOR" bg="#ffffff" color={C.navy} size={56} /></Mid>
      <Mid a={aJangan} y={1500}><Pill text="JANGAN TUNGGU" bg={C.yellow} color={C.navy} size={60} /></Mid>
    </Shot>
  );
};

const Harapan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPakai = at(p, 'pakai cermin', 0.8), aPandang = at(p, 'Alya pandang', 1.9), aPokok = at(p, 'pokok', 2.8), aMak = at(p, 'Mak', 4.1), aDaun = at(p, 'daunnya', 4.9);
  if (f < aPandang - 3) {
    const u = ease((f - aPakai + 2) / 12);
    const on = u >= 1;
    return (
      <Shot
        p={p}
        set="ruangSiang"
        cam={{x: 0, y: 6.6, h: 12.4, pitch: 2}}
        actors={[
          {preset: on ? CAST.alyaKaca : CAST.alya, x: -1.25, z: 1.1, yaw: 12, mood: [[0, 'smile'], [aPakai + 10, 'joy']], pose: [[0, 'clasp'], [aPakai + 10, 'cheer']]},
          {preset: CAST.ibuAlya, x: 1.6, z: 0, yaw: -18, mood: 'happy', pose: [[0, 'offer'], [aPakai + 8, 'heart']], flip: true, look: [-0.04, -0.04]},
        ]}
        extra={() => {
          const g = once('kmh', () => K.glasses3(PINK));
          still(g, [lerp(0.35, -1.1, u), lerp(5.6, 5.45, u) + 0.9 * Math.sin(Math.PI * u), lerp(2.0, 2.65, u)], lerp(0.72, 0.62, u), [0, 0.2, 0]);
          g.visible = !on;
          return G(g);
        }}
      />
    );
  }
  if (f < aMak - 2)
    return (
      <Shot
        p={p}
        set="jalanSiang"
        push={1.05}
        cam={{x: 0.25, y: 6.4, h: 13.0, pitch: 4}}
        actors={[]}
        style={{filter: `blur(${(13 * (1 - ramp(f, aPokok - 4, 14))).toFixed(1)}px)`, transform: 'scale(1.03)'}}
        extra={(k) => G(still(once('pk1', () => Q.leafTree(1700)), [0.25, 0.1, -1.6], 0.94, [0, 0, 0.012 * Math.sin(k * 0.08)]))}
      />
    );
  return (
    <Shot
      p={p}
      set="jalanSiang"
      push={1.03}
      cam={{x: 0, y: 6.5, h: 13.2, pitch: 3}}
      actors={[
        {preset: CAST.alyaKaca, x: -1.65, z: 1.4, yaw: 16, mood: [[0, 'shock'], [aDaun, 'joy']], pose: [[0, 'headBoth'], [aDaun - 3, 'cheer']], talk: [[aMak - 2, p.dur]], look: [0.03, 0.04]},
        {preset: CAST.ibuAlya, x: 2.1, z: 0.6, yaw: -16, mood: [[0, 'smile'], [aDaun + 4, 'joy']], pose: 'heart', look: [-0.04, -0.04]},
      ]}
      extra={(k) => G(
        still(once('pk2', () => Q.leafTree(1500)), [0.35, 0.1, -3.2], 0.98, [0, 0, 0.012 * Math.sin(k * 0.08)]),
        show(once('dn', () => K.say3('Daunnya\nbanyak!', {tail: 'left', em: 0.5})), k, aDaun - 1, [-0.95, 8.6, 1.2], 0.9),
        confetti('daun', k, aDaun + 6, [0.2, 8.4, 0.4], 50),
      )}
    />
  );
};

const Kelas: React.FC<SceneProps> = (p) => {
  const aAngkat = at(p, 'angkat tangan', 0.8), aAwal = at(p, 'paling awal', 1.5);
  return (
    <Shot
      p={p}
      set="kelas"
      push={1.04}
      cam={{x: 0, y: 6.4, h: 12.8, pitch: 3}}
      actors={[
        {preset: CAST.cikgu, x: 2.3, z: -3.2, yaw: -16, mood: 'happy', pose: 'explain', look: [-0.03, -0.03]},
        {preset: CAST.muridP, x: -3.1, z: -1.6, yaw: 8, mood: 'curious', pose: [[0, 'clasp'], [aAwal + 26, 'raise']], look: [0.04, 0]},
        {preset: CAST.murid, x: 3.0, z: -1.3, yaw: -12, mood: 'curious', pose: [[0, 'clasp'], [aAwal + 34, 'raise']], look: [-0.05, 0]},
        {preset: CAST.alyaSekKaca, x: -0.75, z: 1.2, yaw: 2, mood: 'joy', pose: [[0, 'clasp'], [aAngkat - 5, 'raise']]},
      ]}
      extra={() => G(papan('k', '38 + 5', 1.15, 0.75, -0.95), still(once('mjk', () => Q.desk3(true)), [-0.75, 0, 2.45], 0.95))}
    />
  );
};

const Penutup: React.FC<SceneProps> = (p) => {
  const aSaya = at(p, 'Saya Doktor', 3.3);
  return (
    <Closing3D
      p={p}
      doctor="aminah"
      set="studio"
      aSaya={aSaya}
      azPose={[[0, 'clasp'], [aSaya - 6, 'heart']]}
      lines={[
        {a: at(p, 'anak tak fokus', 0.7), node: <Pill text="Anak tak fokus?" bg="#ffffff" color={C.navy} size={54} />},
        {a: at(p, 'periksa matanya', 1.8), node: <Pill text="Periksa matanya dahulu" bg={C.yellow} color={C.navy} size={54} />},
      ]}
      friends={[
        {preset: CAST.ibuAlya, x: -2.55, z: -0.2, yaw: 12, mood: 'happy', pose: [[0, 'clasp'], [aSaya, 'heart']], flip: true},
        {preset: CAST.alyaKaca, x: 2.2, z: 2.0, yaw: -12, scale: 0.97, mood: 'joy', pose: [[0, 'clasp'], [aSaya, 'heart']]},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {intro: Intro, alya: Alya, kabur: Kabur, ujian: Ujian, lima: Lima, satu: Satu, dua: Dua, tiga: Tiga, empat: Empat, lima5: Lima5, segera: Segera, harapan: Harapan, kelas: Kelas, penutup: Penutup};
