// VIDEO 03 25 Dis: takut ke sekolah (Adik Damia dan ibunya). Semua muka = avatar 3D yang dibina dengan kod.
import React from 'react';
import * as THREE from 'three';
import {Actor} from '../../avatar3d/actor';
import {CAST} from '../../avatar3d/cast';
import {clamp01, confetti, ease, G, lerp, once, P3, plaque, pop, pulse, ramp, show, Shot, still, sweat, tears} from '../../avatar3d/kit3d';
import {backpack, banSign, heart, qmark} from '../../avatar3d/props';
import * as K from '../../avatar3d/props3';
import {put, rbox} from '../../avatar3d/sets';
import {text3} from '../../avatar3d/text3';
import {Stamp} from '../_kit/kit';
import {at, C, Closing3D, Five3D, Mid, Name, Pill, row3, SceneProps, tag3, useCurrentFrame} from '../_kit3d/shared';

const beg = () => once('bp', () => backpack());
const q3 = (key: string, c: string, f: number, a: number, pos: P3, s: number, rz: number, seed: number, out?: number) => show(once(`q|${key}`, () => qmark(c)), f, a, pos, s, {rot: [0, 0, rz], seed, bob: 0.1, out});
/** Hati kecil yang dilukis pada tapak tangan (ruang tangan: jari ke bawah, tapak ke +z). */
const palmHeart = (key: string, k = 1) => still(once(`ph|${key}`, () => heart('#E5404B')), [0.02, -0.42, 0.13], Math.max(0.001, 0.2 * k), [0, 0, Math.PI]);

const Intro: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSakit = at(p, 'sakit perut', 1), aTak = at(p, 'tak mahu', 1.9), aJangan = at(p, 'Jangan terus', 3.1), aMeng = at(p, 'mengada', 4);
  const geleng = ramp(f, aTak - 2, 5) * (1 - ramp(f, aJangan - 4, 8));
  return (
    <Shot
      p={p}
      set="pagar"
      cam={{x: 0, y: 7.9, h: 14.2, pitch: 2}}
      actors={[
        {preset: CAST.damia, x: -1.75, z: 1.2, scale: 1.12, yaw: 8, mood: [[0, 'cry'], [aJangan, 'sad']], pose: [[0, 'headBoth'], [aSakit - 3, 'belly'], [aJangan + 6, 'clasp']], wear: [tears('in', f, f < aJangan ? 1.2 : 0.9)], carry: [beg()], head: [0, 0.34 * geleng * Math.sin(f * 0.75), 0]},
        {preset: CAST.azren, x: 1.75, z: 0.2, yaw: -12, talk: true, mood: [[0, 'worried'], [aJangan, 'serious']], pose: [[0, 'chin'], [aSakit, 'explain2'], [aJangan - 2, 'stop']], flip: true, look: [[0, [-0.03, -0.03]], [aJangan, [0, 0]]]},
      ]}
      extra={(k) => G(
        pulse('inp', k, [-1.75, 3.35, 2.6], {r: 1.25, k: ramp(k, aSakit, 8) * (1 - ramp(k, aJangan, 8))}),
        show(once('meng', () => K.say3('Mengada!', {tail: 'left', em: 0.54})), k, aMeng - 5, [-1.72, 9.85, 0.6], 1),
        show(once('mengX', () => K.cross3()), k, aMeng + 8, [0.14, 9.1, 1.3], 1.0, {bob: 0}),
      )}
    />
  );
};

const Damia: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTahun = at(p, 'Tahun Satu', 2.4), aSetiap = at(p, 'Setiap pagi', 3.6), aPerut = at(p, 'perutnya', 4.5);
  if (f < aSetiap - 4)
    return (
      <Shot
        p={p}
        set="bilik"
        cam={{x: 0, y: 5.7, h: 11, pitch: 2}}
        actors={[{preset: CAST.damia, x: -0.55, z: 1.2, yaw: 4, mood: [[0, 'smile'], [aTahun, 'happy']], pose: [[0, 'wave'], [aTahun - 6, 'explain2']], carry: [beg()]}]}
        extra={(k) => G(show(once('thn1', () => K.dayCard('1', 'TAHUN', '#2C93BD', 1.7, 1.9)), k, aTahun - 3, [1.8, 7.0, 1.2], 0.96, {rot: [0, -0.12, 0.05]}))}
      >
        <Name a={4} text="Adik Damia, 7 tahun" />
      </Shot>
    );
  const ring = Math.sin(f * 2.1) * 0.12;
  return (
    <Shot
      p={p}
      set="bilik"
      cam={{x: 0, y: 5.4, h: 10.4, pitch: 2}}
      actors={[{preset: CAST.damia, x: 0.75, z: 1.2, yaw: -6, mood: [[0, 'worried'], [aPerut, 'pain']], pose: [[0, 'clasp'], [aPerut - 4, 'belly']], look: [[0, [-0.05, 0.02]], [aPerut, [0, -0.02]]]}]}
      extra={(k) => G(
        show(once('alarm', () => K.setClock(K.clock3('#E4629F', true), 6)), k, aSetiap - 3, [-1.55, 6.5, 1.0], 1.08, {rot: [0, 0.12, ring], bob: 0.03}),
        pulse('dmp', k, [0.75, 3.0, 2.6], {r: 1.25, k: ramp(k, aPerut, 8)}),
      )}
    />
  );
};

const Pagar: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPeluk = at(p, 'dia peluk', 1.1), aAdik = at(p, 'Adik nak balik', 2.5);
  const u = ease((f - aPeluk + 9) / 11);
  return (
    <Shot
      p={p}
      set="pagar"
      camFrames={24}
      cam={[[0, {x: 0, y: 7.1, h: 13.4, pitch: 2}], [aPeluk - 4, {x: 0.1, y: 7.1, h: 12.9, pitch: 2}]]}
      actors={[
        {preset: CAST.ibuDamia, x: -1.3, z: 0.1, yaw: [[0, 16], [aPeluk, 10]], mood: 'worried', pose: [[0, 'explain2'], [aPeluk - 4, 'childShoulder']], look: [0.03, -0.04]},
        {preset: CAST.damia, x: lerp(1.75, 0.45, u), z: 0.85, yaw: [[0, -10], [aPeluk - 8, -38]], mood: [[0, 'worried'], [aPeluk - 4, 'cry']], pose: [[0, 'clasp'], [aPeluk - 7, 'hugFront']], carry: [beg()], wear: f > aPeluk ? [tears('pg', f, 1.2)] : [], talk: [[aAdik, aAdik + 26]]},
      ]}
      extra={(k) => G(show(once('balik', () => K.say3('Adik nak\nbalik!', {tail: 'left', em: 0.52})), k, aAdik - 2, [1.6, 8.3, 1.4], 1))}
    />
  );
};

const Minggu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aHilang = at(p, 'hilang', 1.8);
  const hop = Math.abs(Math.sin(f * 0.21));
  return (
    <Shot
      p={p}
      set="padang"
      cam={{x: 0, y: 5.4, h: 11.2, pitch: 3}}
      actors={[{preset: CAST.damiaRumah, x: -0.55, y: 0.85 * hop, z: 0.8, yaw: 10 + 6 * Math.sin(f * 0.1), mood: 'joy', pose: 'cheer', noShadow: hop > 0.25, legs: {R: {hip: 0.55 * hop, knee: 0.95 * hop}, L: {hip: 0.2 * hop, knee: 0.75 * hop}}}]}
      extra={(k) => G(
        still(once('bola', () => K.ball3()), [1.75, 0.62 + 1.9 * Math.abs(Math.sin(k * 0.17 + 0.8)), 1.4], 0.82, [k * 0.12, 0.3, k * 0.09]),
        show(once('sab', () => K.dayCard('6', 'SABTU', '#2BB3A3', 1.45, 1.55)), k, 3, [1.95, 7.45, 0.2], 1, {seed: 1, rot: [0, 0, 0.05]}),
        show(once('ahd', () => K.dayCard('7', 'AHAD', '#E4629F', 1.45, 1.55)), k, 8, [2.05, 5.6, 0.2], 1, {seed: 2, rot: [0, 0, -0.06]}),
        show(once('okp', () => K.check3()), k, aHilang - 3, [-1.95, 3.5, 2.2], 0.95, {bob: 0}),
      )}
    />
  );
};

const Klinik: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTak = at(p, 'dan tak jumpa', 1.3), aRupa = at(p, 'Rupa', 3.2), aKeb = at(p, 'kebimbangan', 5.3);
  return (
    <Shot
      p={p}
      set="klinik"
      push={1.03}
      cam={{x: 0, y: 8.55, h: 14.6, pitch: 2}}
      actors={[
        {preset: CAST.ibuDamia, x: -2.7, z: 0, yaw: 14, mood: [[0, 'worried'], [aTak + 10, 'curious'], [aKeb, 'worried']], pose: [[0, 'childShoulder'], [aKeb, 'heart']]},
        {preset: CAST.damia, x: -0.1, z: 1.2, scale: 1.06, yaw: 8, mood: [[0, 'worried'], [aTak, 'curious'], [aRupa, 'sad']], pose: [[0, 'belly'], [aTak + 8, 'clasp']], look: [0.03, 0.03]},
        {preset: CAST.azren, x: 2.6, z: 0, yaw: -16, talk: true, mood: [[0, 'smile'], [aRupa, 'curious'], [aKeb, 'worried']], pose: [[0, 'explain2'], [aTak, 'read'], [aRupa, 'chin'], [aKeb - 4, 'explain2']], hold: {L: f >= aTak && f < aRupa + 2 ? still(once('clip', () => K.clipboard3()), [0, -0.45, 0.45], 0.62, [Math.PI * 0.62, Math.PI, 0]) : null}},
      ]}
      extra={(k) => {
        const c = once('chkS', () => K.clipboard3(4));
        (c.userData.checks as THREE.Object3D[] | undefined)?.forEach((o, i) => o.scale.setScalar(Math.max(0.001, pop(k, aTak + 6 + i * 8))));
        return G(show(c, k, aTak - 3, [-0.1, 10.75, 0.9], 1.0, {out: aRupa - 2, rot: [0, 0, -0.04]}), q3('rp', '#F6C945', k, aRupa, [0.0, 10.6, 0.8], 0.95, -0.08, 1, aKeb - 5));
      }}
    >
      <Stamp f={f} a={aKeb} top="PENILAIAN DOKTOR" big={'KEBIMBANGAN\nBERPISAH'} bigSize={92} y={484} />
    </Shot>
  );
};

const Lima: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBiasa = at(p, 'memang biasa', 1.6), aIni = at(p, 'Ini lima', 2.8);
  if (f >= aIni - 4) return <Five3D p={p} word="CARA" set="studioPink" aFive={at(p, 'lima cara', 3.2)} />;
  return (
    <Shot
      p={p}
      set="pagar"
      cam={{x: 0, y: 7.3, h: 14, pitch: 2}}
      actors={[
        {preset: CAST.murid, x: -2.45, z: 1.4, yaw: 12, mood: [[0, 'worried'], [aBiasa, 'smile']], pose: [[0, 'chin'], [aBiasa, 'cheer']], look: [0.03, 0.03], seed: 3},
        {preset: CAST.muridP, x: 2.45, z: 1.4, yaw: -12, mood: [[0, 'sad'], [aBiasa, 'happy']], pose: [[0, 'clasp'], [aBiasa + 3, 'cheer']], look: [-0.03, 0.03], seed: 8},
        {preset: CAST.azren, x: 0, z: 0, talk: true, mood: [[0, 'smile'], [aBiasa, 'happy']], pose: [[0, 'explain'], [aBiasa, 'thumbs']]},
      ]}
      extra={(k) => G(
        q3('l1', '#F6C945', k, 4, [-2.45, 8.35, 1.4], 0.55, 0.15, 1, aBiasa - 2), q3('l2', '#ffffff', k, 9, [2.45, 8.35, 1.4], 0.55, -0.15, 2, aBiasa - 2),
        ...[-1, 1].map((s) => show(once(`lh${s}`, () => heart(s < 0 ? '#EC4B77' : '#FF9FC2')), k, aBiasa + 2, [2.45 * s, 8.3, 1.4], 0.5, {seed: s, rot: [0, 0, -0.12 * s]})),
      )}
    />
  );
};

/** Titik-titik dari awan cemas ke perut. */
const trail = (key: string, f: number, a: number, from: P3, to: P3, bulge = 0.9) => {
  const N = 9;
  const g = once(`trail|${key}`, () => {
    const q = new THREE.Group();
    for (let i = 0; i < N; i++) put(q, K.sph(0.09), new THREE.MeshBasicMaterial({color: '#FFE08A'}), [0, 0, 0], [0, 0, 0], false);
    return q;
  });
  g.children.forEach((c, i) => {
    const t = (i + 0.5) / N;
    c.position.set(lerp(from[0], to[0], t), lerp(from[1], to[1], t) + bulge * Math.sin(Math.PI * t), lerp(from[2], to[2], t));
    c.scale.setScalar(Math.max(0.001, pop(f, a + i * 2, 8) * (1 + 0.35 * Math.sin(f * 0.35 - i * 0.8))));
  });
  return g;
};
const Satu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSakit = at(p, 'Sakit perutnya', 0.7), aBetul = at(p, 'memang betul', 1.6), aCemas = at(p, 'puncanya cemas', 3.3), aJangan = at(p, 'Jangan ketawakan', 4.4);
  if (f < aJangan - 4)
    return (
      <Shot
        p={p}
        set="studioTeal"
        cam={{x: 0, y: 5.5, h: 12.4, pitch: 1}}
        actors={[{preset: CAST.damia, x: -1.35, z: 0.8, scale: 1.12, yaw: 8, mood: [[0, 'worried'], [aSakit, 'pain'], [aCemas, 'worried']], pose: 'belly', look: [[0, [0, 0]], [aCemas - 6, [0.05, 0.04]]]}]}
        extra={(k) => G(
          pulse('stp', k, [-1.35, 3.45, 2.3], {r: 1.35, k: ramp(k, aSakit, 8)}),
          show(tag3('Betul sakit', '#E5404B', 0.42), k, aBetul, [1.66, 4.55, 1.2], 1, {out: aCemas - 8}),
          show(plaque('cms', () => K.cloud3('#5F6CA8', true), 'Cemas', {w: 2.7, h: 2.5, s: 0.8, at: [0, 0.42, 0.45], em: 0.52}), k, aCemas - 5, [1.8, 6.6, 0.6], 1),
          trail('cms', k, aCemas + 4, [0.75, 5.7, 1.4], [-0.75, 3.75, 2.2], 0.25),
        )}
      />
    );
  return (
    <Shot
      p={p}
      set="padang"
      cam={{x: 0, y: 5.7, h: 12.8, pitch: 2}}
      actors={[
        {preset: CAST.murid, x: -2.35, z: 0.4, yaw: 26, mood: 'joy', pose: 'point', head: [0.05 * Math.sin(f * 0.9), 0, 0], seed: 2},
        {preset: CAST.muridP, x: -0.05, z: -0.2, yaw: 20, mood: 'joy', pose: 'heart', head: [0.05 * Math.sin(f * 0.9 + 1), 0, 0], seed: 5},
        {preset: CAST.damia, x: 2.25, z: 1.1, yaw: -8, mood: 'sad', pose: 'clasp', head: [0.16, 0, 0], look: [0, -0.04]},
      ]}
      extra={(k) => G(
        show(once('haha', () => K.say3('Ha ha ha!', {tail: 'left', em: 0.6})), k, aJangan - 2, [-1.25, 8.2, 1.0], 1),
        show(once('banH', () => banSign()), k, aJangan + 9, [1.22, 7.85, 2.0], 0.8, {bob: 0}),
      )}
    />
  );
};

/** Tiga plak sebaris di atas kepala anak. */
const Tiga3: React.FC<{p: SceneProps; set: 'studioBlue' | 'studioPink'; actor: Actor; items: {key: string; icon: () => THREE.Object3D; label: string; s: number; a: number}[]; em?: number}> = ({p, set, actor, items, em = 0.38}) => (
  <Shot
    p={p}
    set={set}
    push={1.02}
    cam={{x: 0, y: 6.2, h: 13.2, pitch: 1}}
    actors={[actor]}
    extra={(k) => G(...items.map((it, i) => show(plaque(`t3-${it.key}`, it.icon, it.label, {w: 2.12, h: 2.2, s: it.s, at: [0, 0.42, 0.45], em}), k, it.a, [(i - 1) * 2.3, 8.35, 0.4], 1, {seed: i * 2, rot: [0, (1 - i) * 0.1, 0]})))}
  />
);
const Dua: React.FC<SceneProps> = (p) => {
  const aLawat = at(p, 'Lawat sekolah', 1.7), aCuba = at(p, 'cuba pakai', 2.6), aTidur = at(p, 'biasakan tidur', 4);
  return (
    <Tiga3
      p={p}
      set="studioBlue"
      actor={{preset: CAST.damia, x: 0, z: 0.8, yaw: [[0, 0], [aLawat, -10], [aCuba, 0], [aTidur, 10]], mood: [[0, 'smile'], [aCuba, 'happy'], [aTidur + 8, 'joy']], pose: [[0, 'clasp'], [aLawat, 'explain2'], [aCuba, 'hips'], [aTidur, 'cheer']], look: [[0, [0, 0]], [aLawat, [-0.04, 0.05]], [aCuba, [0, 0.05]], [aTidur, [0.04, 0.05]]]}}
      items={[
        {key: 'lawat', icon: () => K.school3(), label: 'Lawat\nsekolah', s: 0.72, a: aLawat - 2},
        {key: 'uni', icon: () => K.uniform3(), label: 'Cuba\nuniform', s: 0.58, a: aCuba - 2},
        {key: 'tidur', icon: () => K.bedMoon(), label: 'Tidur\nawal', s: 0.74, a: aTidur},
      ]}
    />
  );
};

const Tiga: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aPeluk = at(p, 'Peluk', 2.7), aSen = at(p, 'senyum', 3.4), aBeri = at(p, 'beritahu bila', 4), aPergi = at(p, 'kemudian pergi', 5.6), aJangan = at(p, 'Jangan hilang', 6.5);
  if (f >= aJangan - 3)
    return (
      <Shot
        p={p}
        set="pagar"
        cam={{x: 0, y: 6.9, h: 13.6, pitch: 2}}
        actors={[
          {preset: CAST.ibuDamia, x: lerp(-1.45, -2.6, clamp01((f - aJangan) / 40)), y: 0.06 * Math.abs(Math.sin(f * 0.4)), z: -1.2, yaw: -58, mood: 'worried', pose: 'down', tilt: [4, 0], look: [0.05, 0]},
          {preset: CAST.damia, x: 1.25, z: 1.2, yaw: [[0, 20], [aJangan + 14, -20], [aJangan + 26, 0]], mood: [[0, 'curious'], [aJangan + 16, 'cry']], pose: [[0, 'clasp'], [aJangan + 12, 'shrug']], carry: [beg()], wear: f > aJangan + 20 ? [tears('tg', f, 1.1)] : []},
        ]}
        extra={(k) => G(
          q3('g1', '#F6C945', k, aJangan + 5, [0.45, 8.2, 1.2], 0.6, 0.15, 1), q3('g2', '#ffffff', k, aJangan + 10, [2.15, 8.4, 1.2], 0.52, -0.15, 2),
          show(once('sX', () => K.cross3()), k, aJangan + 8, [-2.15, 6.3, 1.4], 1.7, {bob: 0}),
        )}
      />
    );
  const hug = ease((f - aPeluk + 6) / 8) * (1 - ease((f - aBeri + 6) / 9));
  const go = ease((f - aPergi + 2) / 26);
  return (
    <Shot
      p={p}
      set="pagar"
      push={1.02}
      cam={{x: 0, y: 6.8, h: 13.2, pitch: 2}}
      actors={[
        {preset: CAST.ibuDamia, x: lerp(lerp(-1.65, -1.25, hug), -2.75, go), y: go > 0 && go < 1 ? 0.07 * Math.abs(Math.sin(f * 0.5)) : 0, z: lerp(0.2, -0.8, go), yaw: [[0, 16], [aPeluk - 6, 10], [aBeri - 5, 16], [aPergi + 2, -4]], mood: [[0, 'smile'], [aSen - 3, 'joy'], [aBeri, 'happy']], pose: [[0, 'wave'], [aPeluk - 6, 'childShoulder'], [aBeri - 5, 'explain2'], [aPergi, 'wave']], talk: [[aBeri, aPergi - 6]], look: [0.03, -0.03]},
        {preset: CAST.damia, x: lerp(1.45, 0.5, hug), z: 0.9, yaw: [[0, -12], [aPeluk - 7, -38], [aBeri - 6, -14]], mood: [[0, 'worried'], [aPeluk, 'smile'], [aSen - 3, 'joy'], [aBeri, 'curious'], [aPergi, 'happy']], pose: [[0, 'clasp'], [aPeluk - 7, 'hugFront'], [aBeri - 6, 'clasp'], [aPergi, 'wave']], carry: [beg()]},
      ]}
      extra={(k) => G(
        show(once('h3', () => heart()), k, aPeluk + 4, [1.85, 8.1, 0.8], 0.75, {out: aBeri - 6}),
        show(once('jam1', () => { const g = new THREE.Group(); const s = K.say3('Ibu datang\npukul 1', {tail: 'left', em: 0.44}); const c = K.setClock(K.clock3('#E4629F'), 1); still(c, [1.68, 0.74, 0.3], 0.52); g.add(s, c); return g; }), k, aBeri + 3, [1.3, 8.3, 1.2], 1, {out: aPergi + 4}),
      )}
    />
  );
};

const mini = (color: string, w: number, h: number, d: number) => { const g = new THREE.Group(); put(g, rbox(w, h, d, 0.12), new THREE.MeshStandardMaterial({color, roughness: 0.6}), [0, -h / 2, 0]); return g; };
const Empat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aLama = at(p, 'Makin lama', 2.5), aSusah = at(p, 'makin susah', 3.8), aBin = at(p, 'Bincang dengan', 5.1), aMula = at(p, 'dan mula', 6.3);
  if (f < aBin - 4) {
    const TOP = 3.65, n = 5;
    const block = (i: number) => once(`blk${i}`, () => {
      const g = new THREE.Group();
      put(g, rbox(1.15, 0.7, 0.8, 0.12), new THREE.MeshStandardMaterial({color: ['#F2A03D', '#EC7B55', '#E4629F', '#C2487F', '#A5316B'][i], roughness: 0.55}));
      const t = text3(`Hari ${i + 1}`, 0.3, '#ffffff', {flat: true, depth: 0.02});
      t.position.z = 0.42;
      g.add(t);
      return g;
    });
    return (
      <Shot
        p={p}
        set="studioWarm"
        push={1.0}
        cam={{x: 0, y: 6.1, h: 12.0, pitch: 2}}
        actors={[{preset: CAST.damiaRumah, x: -0.82, y: TOP, z: 0.55, scale: 0.44, yaw: [[0, 6], [aLama, 22]], mood: [[0, 'neutral'], [aLama, 'worried'], [aSusah, 'sad']], pose: [[0, 'clasp'], [aSusah, 'shrug']], look: [[0, [0, 0]], [aLama + 12, [0.04, 0.05]]], head: [-0.16 * ramp(f, aLama + 10, 20), 0, 0], noShadow: true}]}
        extra={(k) => G(
          still(once('plE', () => mini('#7A5BD6', 7.4, 0.3, 2.6)), [0, TOP, 0]),
          show(once('rmh', () => K.house3()), k, 2, [-2.12, TOP + 0.89, -0.1], 1.08, {bob: 0}), show(once('skl', () => K.school3()), k, 6, [2.12, TOP + 0.92, -0.2], 1.04, {bob: 0}),
          ...Array.from({length: n}, (_, i) => {
            const a = aLama + i * 11;
            const u = clamp01((k - a) / 7);
            const o = block(i);
            o.visible = k >= a;
            return still(o, [0.52, TOP + 0.37 + i * 0.73 + (1 - u) ** 2 * 3.4, 0.5], 1, [0, 0.06 * (i % 2 ? 1 : -1), 0]);
          }),
        )}
      />
    );
  }
  if (f < aMula - 4)
    return (
      <Shot
        p={p}
        set="pagar"
        cam={{x: 0, y: 7.5, h: 13.2, pitch: 2}}
        actors={[
          {preset: CAST.ibuDamia, x: -1.75, z: 0.5, yaw: 20, mood: [[0, 'worried'], [aBin + 14, 'smile']], pose: 'explain2', talk: [[aBin, aBin + 16]]},
          {preset: CAST.cikgu, x: 1.75, z: 0.5, yaw: -20, mood: 'smile', pose: 'read', hold: {L: still(once('clipG', () => K.clipboard3()), [0, -0.45, 0.45], 0.62, [Math.PI * 0.62, Math.PI, 0])}, talk: [[aBin + 17, aBin + 60]]},
        ]}
      />
    );
  // langkah kecil ke sekolah
  const X = [-2.35, -0.55, 1.75], Y = [3.7, 4.45, 5.2], W = [1.75, 1.75, 2.75];
  const a = [aMula + 6, aMula + 20];
  const hop = (i: number) => clamp01((f - a[i]) / 9);
  const s = hop(0) + hop(1), i0 = Math.min(1, Math.floor(s)), u = Math.min(1, s - i0);
  const PX = [-2.35, -0.55, 1.05];
  const x = lerp(PX[i0], PX[i0 + 1], u), y = lerp(Y[i0], Y[i0 + 1], u) + 0.8 * Math.sin(Math.PI * u);
  return (
    <Shot
      p={p}
      set="studioBlue"
      push={1.0}
      cam={{x: 0, y: 6.1, h: 12.0, pitch: 2}}
      actors={[{preset: CAST.damia, x, y, z: 0.7, scale: 0.44, yaw: 20, mood: [[0, 'smile'], [a[1] + 8, 'joy']], pose: [[0, 'hips'], [a[1] + 8, 'cheer']], noShadow: true, carry: [beg()]}]}
      extra={(k) => G(
        ...X.map((sx, i) => still(once(`stp${i}`, () => mini(['#8E74E8', '#EC5B93', '#F6C945'][i], W[i], 5, 2.2)), [sx, Y[i], 0])),
        still(once('skl2', () => K.school3()), [2.3, Y[2] + 0.84, -0.5], 1.0),
        confetti('emp', k, a[1] + 8, [1.05, 8.4, 0.6], 26),
      )}
    />
  );
};

const Lima5: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aApa = at(p, 'Apa yang paling', 1.9), aMung = at(p, 'Mungkin dia', 3.5), aBuli = at(p, 'dibuli', 4.1), aTandas = at(p, 'takut ke', 4.9), aFaham = at(p, 'tak faham', 6);
  if (f < aMung - 3)
    return (
      <Shot
        p={p}
        set="bilik"
        cam={{x: 0, y: 6.9, h: 13.2, pitch: 2}}
        actors={[
          {preset: CAST.ibuDamia, x: -1.65, z: 0.5, yaw: 22, mood: [[0, 'smile'], [aApa, 'curious']], pose: [[0, 'childShoulder'], [aApa - 6, 'explain2']], talk: [[aApa, aApa + 40]], look: [0.03, -0.04]},
          {preset: CAST.damiaRumah, x: 1.6, z: 1.0, yaw: -16, mood: [[0, 'sad'], [aApa + 20, 'worried']], pose: 'clasp', look: [[0, [0, -0.04]], [aApa, [-0.04, 0.04]]]},
        ]}
        extra={(k) => G(show(once('tanya', () => K.say3('Apa yang\npaling susah\ndi sekolah?', {tail: 'left', em: 0.42})), k, aApa - 2, [1.5, 8.7, 1.0], 1))}
      />
    );
  return (
    <Tiga3
      p={p}
      set="studioPink"
      actor={{preset: CAST.damiaRumah, x: 0, z: 0.8, yaw: [[0, 0], [aBuli, -8], [aTandas, 0], [aFaham, 8]], mood: [[0, 'worried'], [aBuli, 'sad'], [aTandas, 'worried'], [aFaham, 'curious']], pose: [[0, 'clasp'], [aTandas, 'belly'], [aFaham, 'shrug']]}}
      items={[
        {key: 'buli', icon: () => K.bully3(), label: 'Dibuli', s: 0.85, a: aBuli - 3},
        {key: 'tandas', icon: () => K.toilet3(), label: 'Takut ke\ntandas', s: 0.6, a: aTandas - 2},
        {key: 'buku', icon: () => K.book3(), label: 'Tak faham\npelajaran', s: 0.72, a: aFaham - 2},
      ]}
      em={0.36}
    />
  );
};

const Doktor: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aLebih = at(p, 'lebih empat', 2), aMakan = at(p, 'makan dan', 3.8), aTidur = at(p, 'tidur', 4.4), aKalau = at(p, 'Kalau sakit', 4.9), aDemam = at(p, 'demam', 6.1), aMuntah = at(p, 'muntah', 6.6), aPeriksa = at(p, 'periksa segera', 7.2);
  if (f < aKalau - 3) {
    const r = (k: number, i: number, icon: () => THREE.Object3D, label: string, a: number, s: number) => show(row3('dk', icon, label, {w: 3.3, h: 1.4, s, em: 0.33}), k, a, [1.68, 9.5 - i * 1.62, 0.4], 1, {seed: i, rot: [0, -0.08, 0]});
    return (
      <Shot
        p={p}
        set="studioTeal"
        push={1.02}
        cam={{x: 0, y: 7.5, h: 12.9, pitch: 1}}
        actors={[{preset: CAST.azren, x: -1.95, yaw: 12, talk: true, mood: [[0, 'smile'], [aLebih - 8, 'serious'], [aMakan, 'worried']], pose: [[0, 'explain2'], [aLebih - 4, 'present']]}]}
        extra={(k) => G(r(k, 0, () => K.monthCard('#E4629F', 23, 2.1, 1.9), 'Lebih\n4 minggu', aLebih - 2, 0.5), r(k, 1, () => K.plate3(), 'Susah\nmakan', aMakan - 3, 0.56), r(k, 2, () => K.bedMoon(), 'Susah\ntidur', aTidur - 1, 0.54))}
      />
    );
  }
  const an = ramp(f, aDemam, 10);
  return (
    <Shot
      p={p}
      set="studioRed"
      cam={{x: 0, y: 5.4, h: 12.0, pitch: 1}}
      actors={[{preset: CAST.damia, x: -1.4, z: 0.8, scale: 1.12, yaw: 8, mood: [[0, 'pain'], [aDemam, 'sad'], [aPeriksa, 'pain']], pose: 'belly', flush: {color: '#E5404B', amount: 0.36 * an}, wear: an > 0.5 ? [sweat('dk', f)] : []}]}
      extra={(k) => G(
        pulse('dkp', k, [-1.4, 3.45, 2.3], {r: 1.35, color: '#FFC2CC'}),
        show(plaque('dk', () => K.thermo3(), 'Demam', {w: 2.45, h: 2.2, s: 0.82, at: [0, 0.36, 0.45], em: 0.48}), k, aDemam - 3, [1.7, 7.1, 0.5], 1, {seed: 1, rot: [0, -0.08, 0]}),
        show(plaque('dk', () => K.bucket3(), 'Muntah', {w: 2.45, h: 2.2, s: 0.74, at: [0, 0.3, 0.45], em: 0.48}), k, aMuntah - 3, [1.7, 4.65, 0.5], 1, {seed: 2, rot: [0, -0.08, 0]}),
      )}
    >
      <Mid a={aPeriksa} y={1500}><Pill text="PERIKSA SEGERA" bg={C.yellow} color={C.navy} size={66} /></Mid>
    </Shot>
  );
};

const Hati: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aRahsia = at(p, 'rahsia', 1.4), aSetiap = at(p, 'Setiap pagi', 2.2), aLukis = at(p, 'mereka lukis', 3), aHati = at(p, 'hati kecil', 3.6);
  if (f < aLukis - 4)
    return (
      <Shot
        p={p}
        set="bilik"
        cam={{x: 0, y: 6.9, h: 12.8, pitch: 2}}
        actors={[
          {preset: CAST.ibuDamia, x: -1.3, z: 0.3, yaw: 20, mood: [[0, 'smile'], [aRahsia, 'happy']], pose: [[0, 'childShoulder'], [aRahsia - 5, 'point'], [aSetiap, 'heart']], look: [0.04, -0.04], tilt: [0, -3 * ramp(f, aRahsia - 5, 10)]},
          {preset: CAST.damia, x: 1.15, z: 1.0, yaw: -16, mood: [[0, 'curious'], [aRahsia, 'joy']], pose: [[0, 'clasp'], [aRahsia, 'heart']], look: [-0.04, 0.04]},
        ]}
        extra={(k) => G(...[0, 1, 2].map((i) => show(once(`hh${i}`, () => heart(['#EC4B77', '#FF9FC2', '#F6C945'][i])), k, aRahsia + i * 5, [0.9 + i * 0.85, 8.3 + 0.55 * (i % 2), 0.8], 0.42, {seed: i, rot: [0, 0, 0.15 * (1 - i)]})))}
      />
    );
  const k1 = pop(f, aHati - 4, 12), k2 = pop(f, aHati + 5, 12);
  return (
    <Shot
      p={p}
      set="studioPink"
      push={1.08}
      cam={{x: 0, y: 6.0, h: 11.4, pitch: 1}}
      actors={[
        {preset: CAST.ibuDamia, x: -1.7, z: 0, yaw: 8, mood: 'happy', pose: 'showPalm', hold: {R: palmHeart('ibu', k1)}},
        {preset: CAST.damia, x: 1.75, z: 0.9, yaw: -8, mood: 'joy', pose: 'showPalm', flip: true, hold: {L: palmHeart('dam', k2)}},
      ]}
      extra={(k) => G(...[0, 1, 2, 3].map((i) => show(once(`hp${i}`, () => heart(['#F6C945', '#FF9FC2', '#ffffff', '#EC4B77'][i])), k, aHati + 10 + i * 4, ([[0.55, 8.6, -0.6], [2.5, 8.1, -0.6], [1.5, 8.9, -0.8], [0.35, 7.4, -0.9]] as P3[])[i], 0.34, {seed: i, rot: [0, 0, 0.2 * (i % 2 ? 1 : -1)]})))}
    />
  );
};

const Melambai: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aLambai = at(p, 'dia melambai', 0.9);
  return (
    <Shot
      p={p}
      set="pagar"
      push={1.05}
      cam={{x: 0, y: 5.75, h: 11.4, pitch: 2}}
      actors={[
        {preset: CAST.murid, x: -2.65, z: -3.0, yaw: 24, mood: 'happy', pose: 'wave', carry: [once('bp2', () => backpack('#4F8FE8', '#2F6BC2'))], seed: 4},
        {preset: CAST.muridP, x: 2.7, z: -3.2, yaw: -22, mood: 'happy', pose: 'cheer', seed: 9},
        {preset: CAST.damia, x: -0.1, z: 1.3, yaw: 0, mood: [[0, 'smile'], [aLambai, 'joy']], pose: [[0, 'clasp'], [aLambai - 5, 'wave']], carry: [beg()], hold: {R: f > aLambai - 3 ? palmHeart('lam') : null}},
      ]}
      extra={(k) => G(
        show(once('mg3', () => K.dayCard('3', 'MINGGU', '#2BB3A3', 1.55, 1.7)), k, 2, [-2.0, 7.9, 0.8], 0.95, {rot: [0, 0.1, 0.05]}),
        confetti('mel', k, aLambai + 6, [0, 8.2, -0.4], 46),
      )}
    />
  );
};

const Penutup: React.FC<SceneProps> = (p) => {
  const aSaya = at(p, 'Saya Doktor Azren', 4);
  return (
    <Closing3D
      p={p}
      set="studio"
      aSaya={aSaya}
      azPose={[[0, 'explain2'], [aSaya - 4, 'heart']]}
      lines={[
        {a: at(p, 'bukan mengada', 0.6), node: <Pill text="Takut bukan mengada" bg="#ffffff" color={C.navy} size={52} />},
        {a: at(p, 'anak belajar', 2.6), node: <Pill text="Sokongan buat anak berani" bg={C.yellow} color={C.navy} size={52} />},
      ]}
      friends={[
        {preset: CAST.ibuDamia, x: -2.55, z: -0.2, yaw: 12, mood: 'happy', pose: 'heart', flip: true},
        {preset: CAST.damia, x: 2.3, z: 2.6, yaw: -12, mood: 'joy', pose: [[0, 'clasp'], [aSaya, 'cheer']], carry: [beg()]},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {intro: Intro, damia: Damia, pagar: Pagar, minggu: Minggu, klinik: Klinik, lima: Lima, satu: Satu, dua: Dua, tiga: Tiga, empat: Empat, lima5: Lima5, doktor: Doktor, hati: Hati, melambai: Melambai, penutup: Penutup};
