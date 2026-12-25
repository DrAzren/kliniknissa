// VIDEO 02 25 Dis: demensia (Mak Rokiah dan anaknya Aida). Semua muka = avatar 3D yang dibina dengan kod.
import React from 'react';
import * as THREE from 'three';
import {Actor} from '../../avatar3d/actor';
import {CAST} from '../../avatar3d/cast';
import {clamp01, confetti, ease, G, lerp, once, P3, plaque, pop, pulse, ramp, show, Shot, smoke, still, sweat, tears} from '../../avatar3d/kit3d';
import {banSign, heart, qmark} from '../../avatar3d/props';
import * as K from '../../avatar3d/props3';
import {put, rbox} from '../../avatar3d/sets';
import {text3} from '../../avatar3d/text3';
import {CUPBOARDS, stoveCounter} from '../../avatar3d/world';
import {Stamp} from '../_kit/kit';
import {at, C, Closing3D, driveIn, Five3D, Mid, Name, Pill, row3, SceneProps, tag3, tick3, useCurrentFrame} from '../_kit3d/shared';

const SIT: Actor['legs'] = {R: {hip: 1.5, knee: 1.5, out: 0.1, foot: 0}, L: {hip: 1.5, knee: 1.5, out: 0.1, foot: 0}};
void SIT;
const clip = (key: string) => still(once(`clip|${key}`, () => K.clipboard3()), [0, -0.75, 0.32], 0.62, [Math.PI * 0.62, Math.PI, 0]);
const bagHand = (key: string) => still(once(`bag|${key}`, () => K.shopBag()), [0, -0.62, 0.02], 0.8, [Math.PI, 0, 0]);
const q3 = (key: string, c: string, f: number, a: number, pos: P3, s: number, rz: number, seed: number, out?: number) => show(once(`q|${key}`, () => qmark(c)), f, a, pos, s, {rot: [0, 0, rz], seed, bob: 0.1, out});

const Intro: React.FC<SceneProps> = (p) => {
  const aSoal = at(p, 'soalan', 1), aSama = at(p, 'yang sama', 1.5), aJangan = at(p, 'Jangan terus', 2.4), aBiasa = at(p, 'Biasalah', 3.6);
  const say = (i: number, a: number, x: number, y: number, k: number) => show(once(`dm${i}`, () => K.say3('Dah makan?', {tail: 'left', em: 0.5, bg: i === 1 ? '#F6C945' : i === 2 ? '#FFB3CF' : '#ffffff'})), k, a, [x, y, 0.9 + i * 0.25], 1, {seed: i, out: aJangan - 3, rot: [0, 0, 0.03 * (i - 1)]});
  return (
    <Shot
      p={p}
      set="studioPink"
      cam={{x: 0, y: 8.3, h: 14.4, pitch: 2}}
      actors={[
        {preset: CAST.rokiah, x: -1.9, yaw: [[0, 8], [aJangan, 16]], mood: [[0, 'curious'], [aSama, 'worried']], pose: [[0, 'shrug'], [aSama, 'chin'], [aJangan, 'clasp']], talk: [[0, aJangan - 6]]},
        {preset: CAST.azren, x: 1.85, yaw: -10, talk: [[aJangan - 2, 999]], mood: [[0, 'worried'], [aJangan, 'serious'], [aBiasa, 'worried']], pose: [[0, 'chin'], [aJangan, 'stop'], [aBiasa + 6, 'explain']], flip: true},
      ]}
      extra={(k) => G(
        say(0, 2, -1.3, 11.45, k), say(1, aSoal - 2, 0.35, 10.75, k), say(2, aSama, 1.7, 11.75, k),
        show(once('biasa', () => K.say3('Biasalah, dah tua', {tail: 'right', em: 0.52, w: 5.4})), k, aBiasa - 2, [0, 11.25, 0.8], 1),
        show(once('biasaX', () => K.cross3()), k, aBiasa + 16, [2.75, 10.65, 1.5], 1.1, {bob: 0}),
      )}
    />
  );
};

const Rokiah: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAida = at(p, 'anaknya Aida', 3.2), aPulang = at(p, 'pulang ke kampung', 4.2), aSesuatu = at(p, 'perasan sesuatu', 5.8);
  const u = ease((f - aAida + 12) / 30);
  const walk = u > 0 && u < 1 ? 0.07 * Math.abs(Math.sin(f * 0.55)) : 0;
  return (
    <Shot
      p={p}
      set="jalanSiang"
      camFrames={26}
      push={1.03}
      cam={[[0, {x: -0.6, y: 6.9, h: 11.6, pitch: 3}], [aAida - 14, {x: 0.35, y: 7.0, h: 12.8, pitch: 3}], [aSesuatu - 4, {x: 0.25, y: 7.1, h: 11.6, pitch: 3}]]}
      actors={[
        {preset: CAST.rokiah, x: lerp(-0.6, -1.35, u), yaw: [[0, 0], [aAida, 18], [aSesuatu, -14]], mood: [[0, 'happy'], [aAida, 'joy'], [aSesuatu - 6, 'curious']], pose: [[0, 'wave'], [aAida, 'explain'], [aSesuatu - 6, 'chin']], look: [[0, [0, 0]], [aSesuatu - 4, [-0.05, 0.05]]]},
        {preset: CAST.aida, x: lerp(6.6, 1.75, u), y: walk, z: 0.2, yaw: [[0, -34], [aPulang + 10, -18]], mood: [[0, 'happy'], [aSesuatu, 'worried']], pose: [[0, 'wave'], [aSesuatu - 4, 'heart']], hide: f < aAida - 14},
      ]}
      extra={(k) => G(
        f >= aAida - 14 && still(once('lug', () => K.luggage3()), [lerp(8.5, 3.45, u), 0.02, 0.6], 0.72, [0, -0.35, 0.02 * Math.sin(k * 0.7) * (1 - u)]),
        q3('r1', '#F6C945', k, aSesuatu, [-1.05, 9.7, 0.6], 0.6, -0.15, 1),
      )}
    >
      <Name a={4} text="Mak Rokiah, 72 tahun" out={aSesuatu - 8} />
    </Shot>
  );
};

const Hangus: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aNama = at(p, 'Nama cucu', 1.6), aTukar = at(p, 'tertukar', 2.4);
  if (f < aNama - 3)
    return (
      <Shot
        p={p}
        set="dapur"
        cam={{x: 0, y: 7.2, h: 11.6, pitch: 4}}
        actors={[{preset: CAST.rokiah, x: 0, z: -0.8, mood: 'shock', pose: 'headBoth', head: [0.05, 0.05 * Math.sin(f / 5), 0]}]}
        extra={(k) => G(
          still(once('stv', () => stoveCounter()), [0, 0, 1.75]), still(once('hpot', () => K.pot3(true)), [0, 4.42, 1.75], 1.05),
          smoke('hs1', k, [-0.55, 4.9, 1.8], {n: 10, rise: 4.4, size: 0.5, color: '#4A4456', alpha: 0.9, drift: 0.9, speed: 0.6}),
          smoke('hs2', k + 11, [0.6, 4.9, 1.7], {n: 9, rise: 4.0, size: 0.46, color: '#6B6478', alpha: 0.85, drift: 1.0, speed: 0.55}),
        )}
      />
    );
  return (
    <Shot
      p={p}
      set="ruangSiang"
      push={1.0}
      cam={{x: 0, y: 6.6, h: 13.6, pitch: 3}}
      actors={[
        {preset: CAST.rokiah, x: -1.7, z: 0.5, yaw: 24, mood: [[0, 'curious']], pose: 'point', talk: true, look: [0.04, -0.03], flip: false},
        {preset: CAST.cucu, x: 1.9, z: 1.0, yaw: -22, mood: [[0, 'curious'], [aTukar, 'sad']], pose: [[0, 'down'], [aTukar, 'shrug']], look: [-0.04, 0.04]},
      ]}
      extra={(k) => G(show(once('nama', () => K.say3('Ali? Amir? Adam?', {tail: 'left', em: 0.56})), k, aNama - 1, [0.6, 9.15, 1.4], 1))}
    />
  );
};

const Sesat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKedai = at(p, 'pergi ke kedai', 1), aTak = at(p, 'dan tak jumpa', 2.3), aPulang = at(p, 'jalan pulang', 3);
  const u = clamp01(f / Math.max(1, aTak - 4));
  const go = f < aTak - 4;
  void aKedai;
  return (
    <Shot
      p={p}
      set="jalanSenja"
      camFrames={26}
      push={1.0}
      cam={[[0, {x: 0.3, y: 6.9, h: 13.2, pitch: 3}], [aTak - 6, {x: 0.15, y: 7.1, h: 11.4, pitch: 3}]]}
      actors={[
        {
          preset: CAST.rokiah, x: lerp(-3.6, 0, u), y: go ? 0.07 * Math.abs(Math.sin(f * 0.42)) : 0, z: 0.6, tilt: [0, go ? 1.6 * Math.sin(f * 0.42) : 0],
          yaw: [[0, 42], [aTak - 6, 0], [aTak + 10, -30], [aPulang + 6, 28], [aPulang + 26, 0]],
          mood: [[0, 'smile'], [aTak - 4, 'curious'], [aTak + 10, 'worried'], [aPulang + 8, 'sad']], pose: [[0, 'carry'], [aPulang + 10, 'carry']], hold: {R: bagHand('sesat')},
          look: [[0, [0.03, 0]], [aTak + 8, [-0.05, 0.03]], [aPulang + 4, [0.05, 0.03]]],
        },
      ]}
      extra={(k) => G(
        show(once('sp', () => K.signpost3()), k, 0, [2.55, 0, -0.6], 0.9, {bob: 0}),
        q3('s1', '#F6C945', k, aTak, [-1.75, 9.1, 0.6], 0.66, 0.2, 1), q3('s2', '#ffffff', k, aPulang, [1.35, 9.75, 0.4], 0.56, -0.2, 2), q3('s3', '#FF9FC2', k, aPulang + 7, [-0.35, 10.0, 0.2], 0.5, 0.06, 3),
      )}
    />
  );
};

const Klinik: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBeberapa = at(p, 'Selepas beberapa', 2), aSah = at(p, 'doktor sahkan', 3.8), aCop = at(p, 'ada demensia', 5.4);
  return (
    <Shot
      p={p}
      set="klinik"
      push={1.03}
      cam={{x: 0, y: 8.75, h: 14.6, pitch: 2}}
      actors={[
        {preset: CAST.aida, x: -2.75, z: -0.5, yaw: 20, mood: [[0, 'worried'], [aCop, 'sad']], pose: [[0, 'shoulder'], [aCop + 4, 'heart']]},
        {preset: CAST.rokiah, x: -0.55, z: 0.7, yaw: 10, mood: [[0, 'neutral'], [aBeberapa, 'curious'], [aCop, 'worried']], pose: [[0, 'clasp']]},
        {preset: CAST.azren, x: 2.3, z: 0.2, yaw: -16, talk: true, mood: [[0, 'smile'], [aSah, 'serious'], [aCop, 'worried']], pose: [[0, 'read'], [aSah, 'explain2']], hold: {L: f < aSah + 2 ? clip('klin') : null}},
      ]}
      extra={(k) => {
        const c = once('chk5', () => K.clipboard3(4));
        (c.userData.checks as THREE.Object3D[] | undefined)?.forEach((o, i) => o.scale.setScalar(Math.max(0.001, pop(k, aBeberapa + 8 + i * 9))));
        return G(show(c, k, aBeberapa - 4, [0.5, 11.2, 0.9], 1.0, {out: aSah + 4, rot: [0, 0, -0.04]}));
      }}
    >
      <Stamp f={f} a={aCop} top="DIAGNOSIS" big="DEMENSIA" bigSize={130} y={490} />
    </Shot>
  );
};

const CROWD = [CAST.atok, CAST.nenek2, CAST.atok2, CAST.nenek3, CAST.atok3, CAST.nenek, CAST.atok2, CAST.rokiah, CAST.atok, CAST.nenek2];
const Statistik: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aSatu = at(p, 'satu daripada sepuluh', 1), aWarga = at(p, 'warga emas', 2);
  const hi = 7;
  const k1 = ramp(f, aSatu, 12);
  const actors: Actor[] = CROWD.map((c, i) => {
    const row = i < 5 ? 0 : 1, col = i % 5;
    const on = i === hi;
    return {
      preset: c, scale: on ? lerp(0.5, 0.6, k1) : 0.5, x: (col - 2) * 1.62 + (row ? 0.0 : 0.0), y: row ? 0 : 5.35, z: row ? 0.4 + (on ? 0.8 * k1 : 0) : -0.6, seed: i * 3,
      mood: on ? [[0, 'smile'], [aSatu, 'worried']] : i % 3 ? 'smile' : 'happy', pose: on ? [[0, 'down'], [aSatu, 'chin']] : 'down', noShadow: !row,
      flush: on ? undefined : {color: '#5B4FA8', amount: 0.0},
    };
  });
  return (
    <Shot
      p={p}
      set="studio"
      push={1.0}
      cam={{x: 0, y: 6.6, h: 15.4, pitch: 2}}
      actors={actors}
      extra={(k) => {
        const plat = once('platS', () => {
          const g = new THREE.Group();
          put(g, rbox(8.6, 0.26, 2.2, 0.12), new THREE.MeshStandardMaterial({color: '#7A5BD6', roughness: 0.6}), [0, 5.2, -0.6]);
          put(g, rbox(8.6, 0.26, 2.6, 0.12), new THREE.MeshStandardMaterial({color: '#7A5BD6', roughness: 0.6}), [0, -0.15, 0.5]);
          return g;
        });
        const ring = once('ringS', () => {
          const g = new THREE.Group();
          put(g, new THREE.TorusGeometry(1.0, 0.07, 14, 60), new THREE.MeshBasicMaterial({color: '#F6C945'}), [0, 0, 0], [Math.PI / 2, 0, 0], false);
          return g;
        });
        return G(plat, show(ring, k, aSatu, [0, 0.14, 1.2], 1.05 + 0.05 * Math.sin(k / 5), {bob: 0}), show(once('exS', () => K.arrowUp3('#F6C945')), k, aSatu + 6, [0, 5.05, 1.6], 0.001, {}));
      }}
    >
      <Mid a={aSatu - 2} y={478}><Pill text="1 daripada 10" bg={C.yellow} color={C.navy} size={84} /></Mid>
      <Mid a={aWarga} y={1560}><Pill text="warga emas di Malaysia" bg={C.navy} size={52} /></Mid>
    </Shot>
  );
};

const Lima: React.FC<SceneProps> = (p) => <Five3D p={p} word="PERKARA" set="studioPink" aFive={at(p, 'lima perkara', 0.4)} />;

const Satu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBukan = at(p, 'bukan proses', 1.6), aSek = at(p, 'Sekali sekala', 3.2), aKunci = at(p, 'letak kunci', 4.6), aItu = at(p, 'itu biasa', 5.4), aSesat = at(p, 'Sesat di jalan', 6.4), aPet = at(p, 'itu petanda', 8.4);
  if (f < aSek - 4)
    return (
      <Shot
        p={p}
        set="studioTeal"
        cam={{x: 0, y: 7.6, h: 12.8, pitch: 1}}
        actors={[{preset: CAST.azren, x: -1.9, yaw: 10, talk: true, mood: [[0, 'smile'], [aBukan, 'serious']], pose: [[0, 'explain2'], [aBukan, 'stop']]}]}
        extra={(k) => G(
          show(once('br1', () => K.brain3()), k, 10, [1.7, 8.0, 0.4], 1.35, {rot: [0, -0.25 + 0.15 * Math.sin(k / 16), 0]}),
          show(tag3('Penuaan biasa', '#1E1A4A', 0.46), k, aBukan - 4, [1.62, 6.05, 0.9], 0.95),
          show(once('br1x', () => banSign()), k, aBukan + 8, [1.7, 7.75, 1.7], 1.35, {bob: 0}),
        )}
      />
    );
  if (f < aSesat - 4)
    return (
      <Shot
        p={p}
        set="ruangSiang"
        cam={{x: 0, y: 7.6, h: 12.8, pitch: 2}}
        actors={[{preset: CAST.atok, x: -0.9, z: 0.7, yaw: [[0, -14], [aKunci, 16]], mood: [[0, 'curious'], [aKunci + 6, 'shock'], [aItu, 'joy']], pose: [[0, 'chin'], [aKunci - 4, 'shrug'], [aItu, 'thumbs']], look: [[0, [-0.04, 0]], [aKunci, [0.05, 0.02]]]}]}
        extra={(k) => G(
          show(once('ky', () => K.keys3()), k, aKunci - 6, [2.15, 7.9, 0.8], 1.55, {rot: [0, 0, 0.12 * Math.sin(k / 5)]}),
          show(tag3('BIASA', '#1E9E8C', 0.62), k, aItu, [1.9, 5.95, 1.4], 1), tick3('biasa', k, aItu + 4, [2.95, 9.15, 1.4], true, 1.05),
        )}
      />
    );
  return (
    <Shot
      p={p}
      set="jalanSenja"
      cam={{x: 0, y: 7.6, h: 12.8, pitch: 2}}
      actors={[{preset: CAST.rokiah, x: -1.0, z: 0.7, yaw: [[0, 0], [aSesat + 8, -26], [aSesat + 30, 26], [aPet, 6]], mood: [[0, 'worried'], [aPet, 'sad']], pose: [[0, 'chin']], look: [[0, [0, 0]], [aSesat + 8, [-0.05, 0]], [aSesat + 30, [0.05, 0]]]}]}
      extra={(k) => G(
        show(once('sp2', () => K.signpost3()), k, aSesat - 4, [2.35, 0, 0.2], 0.92, {bob: 0}),
        q3('p1', '#F6C945', k, aSesat + 10, [-2.4, 9.2, 0.6], 0.62, 0.2, 1), q3('p2', '#ffffff', k, aSesat + 20, [0.6, 9.8, 0.4], 0.56, -0.15, 2),
        show(tag3('PETANDA', '#E5404B', 0.62), k, aPet, [1.75, 5.95, 1.6], 1),
      )}
    />
  );
};

const Dua: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aIngat = at(p, 'ingatan sahaja', 0.8), aKata = at(p, 'Susah cari', 2), aMasa = at(p, 'keliru masa', 3.4), aAngai = at(p, 'perangai berubah', 5);
  const an = ramp(f, aAngai, 8);
  const pq = (k: number, key: string, icon: () => THREE.Object3D, label: string, a: number, x: number, y: number, s: number) => show(plaque(`dd-${key}`, icon, label, {w: 2.2, h: 2.35, s, at: [0, 0.42, 0.45], em: 0.35}), k, a, [x, y, 0.8], 1, {seed: x + y, rot: [0, x > 0 ? -0.1 : 0.1, 0]});
  const cp = () => { const g = new THREE.Group(); const c = K.setClock(K.clock3('#6157C5'), 9.75) as THREE.Object3D; still(c, [-0.3, 0.12, 0], 0.66); const n = K.pin3(); still(n, [0.55, -0.1, 0.2], 0.62); g.add(c, n); return g; };
  const talkIcon = () => { const g = new THREE.Group(); const s = K.say3('. . .', {em: 0.72, bg: '#6157C5', fg: '#ffffff'}); s.position.y = 0.12; g.add(s); return g; };
  const mask = () => { const g = new THREE.Group(); const mk = (c: string, up: boolean) => { const q = new THREE.Group(); put(q, K.sph(0.62), K.M(c, 0.5)).scale.z = 0.4; for (const s of [-1, 1]) put(q, K.sph(0.09), K.M('#1E1A4A', 0.4), [0.22 * s, 0.14, 0.24], [0, 0, 0], false); const t = put(q, new THREE.TorusGeometry(0.24, 0.045, 10, 30, Math.PI), K.M('#1E1A4A', 0.4), [0, up ? -0.06 : -0.3, 0.25], [0, 0, up ? Math.PI : 0], false); void t; return q; }; g.add(still(mk('#F6C945', true), [-0.42, 0.14, 0], 0.8, [0, 0, 0.1]), still(mk('#E5604B', false), [0.42, -0.06, 0.22], 0.8, [0, 0, -0.1])); return g; };
  return (
    <Shot
      p={p}
      set="studioPink"
      cam={{x: 0, y: 7.35, h: 13.4, pitch: 1}}
      actors={[
        {
          preset: CAST.rokiah, x: 0, yaw: [[0, 0], [aKata, -6], [aMasa, 8], [aAngai, 0]], mood: [[0, 'neutral'], [aKata, 'curious'], [aMasa, 'worried'], [aAngai - 2, 'angry']],
          pose: [[0, 'clasp'], [aKata - 2, 'chin'], [aMasa, 'shrug'], [aAngai - 2, 'hips']], flush: {color: '#E0342E', amount: 0.32 * an}, tilt: [0, an * 0.8 * Math.sin(f * 1.7)], talk: [[aKata, aKata + 14]],
        },
      ]}
      extra={(k) => G(
        show(once('dbr', () => K.brain3()), k, 8, [0, 10.35, 0.3], 0.72, {out: aKata - 4}), tick3('dbr', k, aIngat, [0.75, 9.95, 0.9], true, 0.001),
        pq(k, 'kata', talkIcon, 'Susah cari\nperkataan', aKata, -2.42, 8.7, 0.8), pq(k, 'masa', cp, 'Keliru masa\n& tempat', aMasa, 2.42, 8.7, 0.95),
        pq(k, 'angai', mask, 'Perangai\nberubah', aAngai, -2.42, 6.1, 0.9),
      )}
    />
  );
};

const Tiga: React.FC<SceneProps> = (p) => {
  const aTeka = at(p, 'Jangan teka', 0.6), aMur = at(p, 'Kemurungan', 1.8), aTir = at(p, 'masalah tiroid', 2.8), aB = at(p, 'kurang vitamin', 3.9), aUbat = at(p, 'kesan ubat', 5.6), aNampak = at(p, 'boleh nampak', 6.4), aRawat = at(p, 'boleh dirawat', 8.4);
  const r = (k: number, i: number, icon: () => THREE.Object3D, label: string, a: number, s: number) => show(row3('dt', icon, label, {w: 3.35, h: 1.12, s, em: 0.42}), k, a, [1.7, 9.95 - i * 1.29, 0.4], 1, {seed: i, rot: [0, -0.08, 0]});
  return (
    <Shot
      p={p}
      set="studioTeal"
      cam={{x: 0, y: 7.55, h: 12.7, pitch: 1}}
      actors={[{preset: CAST.azren, x: -1.95, yaw: 12, talk: true, mood: [[0, 'smile'], [aTeka, 'serious'], [aMur, 'neutral'], [aNampak, 'worried'], [aRawat, 'happy']], pose: [[0, 'explain2'], [aTeka, 'stop'], [aMur, 'present'], [aNampak, 'chin'], [aRawat - 4, 'thumbs']]}]}
      extra={(k) => G(
        r(k, 0, () => K.cloud3('#7D8BB8', false, true), 'Kemurungan', aMur, 0.42), r(k, 1, () => K.thyroid3(), 'Masalah\ntiroid', aTir, 0.44),
        r(k, 2, () => K.bottle3(), 'Kurang\nvitamin B12', aB, 0.46), r(k, 3, () => K.capsule3(), 'Kesan ubat', aUbat, 0.56),
      )}
    >
      <Mid a={aRawat - 6} y={1535}><Pill text="Ada yang boleh dirawat" bg={C.green} size={54} /></Mid>
    </Shot>
  );
};

const Empat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aAyat = at(p, 'Guna ayat', 1.9), aMasa = at(p, 'beri masa', 3), aRutin = at(p, 'kekalkan rutin', 4.1);
  const calm = f >= aAyat - 4;
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: 0, y: 7.75, h: 13.2, pitch: 2}}
      actors={[
        {preset: CAST.aida, x: -1.85, z: 0.6, yaw: [[0, 24], [aAyat, 18]], mood: [[0, 'angry'], [aAyat - 4, 'smile'], [aMasa, 'calm'], [aRutin, 'happy']], pose: [[0, 'point'], [aAyat - 4, 'explain2'], [aMasa, 'clasp'], [aRutin, 'heart']], flush: {color: '#E0342E', amount: calm ? 0 : 0.28}, talk: calm ? [[aAyat, aAyat + 22]] : true},
        {preset: CAST.rokiah, x: 1.75, z: 0.6, yaw: -20, mood: [[0, 'angry'], [aAyat - 4, 'curious'], [aMasa, 'curious'], [aRutin, 'smile']], pose: [[0, 'hips'], [aAyat - 4, 'clasp'], [aMasa, 'chin'], [aRutin, 'clasp']], tilt: [0, calm ? 0 : 1.1 * Math.sin(f * 1.6)]},
      ]}
      extra={(k) => G(
        show(once('bolt4', () => K.cloud3('#5A5580', true)), k, 4, [0, 10.1, 0.4], 0.7, {out: aAyat - 8}), show(once('ban4', () => banSign()), k, 14, [0, 9.9, 1.6], 1.0, {out: aAyat - 8, bob: 0}),
        show(once('teh', () => K.say3('Nak teh?', {tail: 'left', em: 0.62})), k, aAyat, [-1.1, 10.35, 1.2], 1, {out: aMasa - 3}),
        show(plaque('e4d', () => K.hourglass3(), 'Beri masa', {w: 2.5, h: 2.1, s: 0.66, at: [0, 0.3, 0.45], em: 0.4}), k, aMasa, [0, 10.2, 1.0], 1, {out: aRutin - 3}),
        show(once('rut4', () => {
          const g = new THREE.Group();
          put(g, rbox(6.2, 1.75, 0.26, 0.34), K.M('#ffffff', 0.6));
          const sun = new THREE.Group();
          put(sun, K.sph(0.34), K.M('#F6C945', 0.4));
          for (let i = 0; i < 8; i++) put(sun, K.caps(0.055, 0.16), K.M('#F6C945', 0.4), [Math.cos((i * Math.PI) / 4) * 0.56, Math.sin((i * Math.PI) / 4) * 0.56, 0], [0, 0, (i * Math.PI) / 4 + Math.PI / 2]);
          const arr = (x: number) => { const a = text3('›', 1.0, '#8E74E8', {flat: true, depth: 0.04}); a.position.set(x, 0, 0.16); return a; };
          g.add(still(sun, [-2.2, 0, 0.4], 0.9), still(K.plate3(), [0, 0, 0.35], 0.68), still(K.bed3(), [2.15, -0.1, 0.35], 0.62));
          void arr;
          for (const x of [-1.1, 1.05]) put(g, K.extrude([[-0.16, 0.24], [0.2, 0], [-0.16, -0.24]], 0.06, 0.02), K.M('#8E74E8', 0.5), [x, 0, 0.18]);
          return g;
        }), k, aRutin, [0, 10.35, 0.9], 0.98),
      )}
    />
  );
};

const Lima5: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aGilir = at(p, 'Bergilir', 1.7), aLetih = at(p, 'Penjaga yang letih', 3.2), aMur = at(p, 'mudah murung', 4.3);
  const u = ease((f - aGilir + 8) / 18);
  return (
    <Shot
      p={p}
      set="ruangSiang"
      camFrames={22}
      cam={[[0, {x: 0, y: 7.6, h: 12.8, pitch: 2}], [aGilir - 8, {x: 0.35, y: 7.75, h: 13.2, pitch: 2}]]}
      actors={[
        {preset: CAST.aida, x: lerp(0, -1.45, u), z: 0.6, yaw: [[0, 0], [aGilir, 14]], mood: [[0, 'tired'], [aGilir, 'smile'], [aLetih, 'tired'], [aMur, 'sad']], pose: [[0, 'head'], [aGilir, 'clasp'], [aLetih, 'head'], [aMur + 4, 'clasp']], wear: f < aGilir ? [sweat('aida', f)] : []},
        {preset: CAST.abang, x: lerp(6.8, 1.85, u), z: 0.4, yaw: -16, mood: [[0, 'smile'], [aLetih, 'worried']], pose: [[0, 'wave'], [aGilir + 16, 'clasp'], [aLetih, 'shoulder']], flip: true, hide: f < aGilir - 10},
      ]}
      extra={(k) => G(
        show(once('cyc5', () => K.cycle3()), k, aGilir + 4, [0.25, 10.3, 0.9], 0.78, {rot: [0, 0, -k * 0.045], out: aLetih - 4}),
        show(once('rc5', () => K.cloud3('#6C7AA8', false, true)), k, aMur - 2, [-1.45, 10.75, 0.6], 0.62),
      )}
    />
  );
};

const Segera: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTiba = at(p, 'tiba tiba', 0.9), aKec = at(p, 'itu kecemasan', 1.8), aBawa = at(p, 'Bawa ke hospital', 2.6);
  const sh = ramp(f, aTiba, 5) * (1 - ramp(f, aTiba + 16, 10));
  return (
    <Shot
      p={p}
      set="studioRed"
      cam={{x: 0, y: 7.2, h: 13.2, pitch: 1}}
      actors={[{preset: CAST.rokiah, x: -0.9 + 0.05 * sh * Math.sin(f * 2), yaw: [[0, 6], [aTiba, -10], [aKec, 8]], mood: [[0, 'neutral'], [aTiba, 'shock'], [aKec, 'worried']], pose: [[0, 'clasp'], [aTiba - 3, 'headBoth']], tilt: [0, 2 * sh * Math.sin(f * 0.8)]}]}
      extra={(k) => G(
        pulse('kpl', k, [-0.9, 8.0, -0.6], {r: 2.9, color: '#FFC2CC', k: ramp(k, aTiba, 8)}),
        q3('k1', '#F6C945', k, aTiba, [1.55, 9.6, 0.8], 0.85, -0.18, 1), q3('k2', '#ffffff', k, aTiba + 5, [2.6, 8.1, 0.6], 0.62, 0.15, 2), q3('k3', '#FF9FC2', k, aTiba + 9, [-3.0, 9.4, 0.4], 0.6, 0.2, 3),
        driveIn(k, aBawa - 5, once('ambD', () => K.ambulance3()), [1.15, 3.5, 2.2], 0.82),
      )}
    >
      <Mid a={aBawa} y={1540}><Pill text="BAWA KE HOSPITAL SEGERA" bg={C.yellow} color={C.navy} size={56} /></Mid>
    </Shot>
  );
};

const Harapan: React.FC<SceneProps> = (p) => {
  const aTapi = at(p, 'tapi rawatan', 1.6), aSok = at(p, 'sokongan', 2.6), aBantu = at(p, 'boleh membantu', 3.2);
  return (
    <Shot
      p={p}
      set="studio"
      cam={{x: 0, y: 8.3, h: 14.2, pitch: 2}}
      actors={[
        {preset: CAST.rokiah, x: -2.45, z: 0.1, yaw: 14, mood: [[0, 'neutral'], [aBantu, 'smile']], pose: 'clasp'},
        {preset: CAST.aida, x: 2.45, z: 0, yaw: -14, mood: [[0, 'worried'], [aTapi, 'smile'], [aBantu, 'happy']], pose: [[0, 'clasp'], [aBantu, 'heart']]},
        {preset: CAST.azren, x: 0, z: 1.2, talk: true, mood: [[0, 'worried'], [aTapi, 'smile'], [aBantu, 'happy']], pose: [[0, 'explain2'], [aTapi, 'explain']]},
      ]}
      extra={(k) => G(
        show(plaque('hr', () => K.capsule3(), 'Rawatan', {w: 2.9, h: 2.0, s: 0.72, at: [0, 0.32, 0.45], em: 0.46}), k, aTapi + 4, [-1.75, 11.15, 0.5], 1, {seed: 1}),
        show(plaque('hr', () => heart(), 'Sokongan', {w: 2.9, h: 2.0, s: 0.92, at: [0, 0.32, 0.45], em: 0.46}), k, aSok, [1.75, 11.15, 0.5], 1, {seed: 2}),
      )}
    />
  );
};

const LABELS = ['GULA', 'CAWAN', 'BERAS', 'PINGGAN'];
const Dapur: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aLabel = at(p, 'labelkan almari', 0.6), aMasak = at(p, 'memasak bersama', 1.8), aLupa = at(p, 'mungkin lupa nama', 4), aTahu = at(p, 'tapi dia tahu', 5.4), aSayang = at(p, 'disayangi', 6.6);
  const hug = f >= aLupa - 4;
  const st = f / 7;
  const stirPos = (k: number): P3 => [0.55 + 0.32 * Math.cos(k / 7), 5.05, 1.75 + 0.2 * Math.sin(k / 7)];
  const labels = (k: number) => CUPBOARDS.map(([x, y, z], i) => {
    const t = once(`lab${i}`, () => {
      const g = new THREE.Group();
      put(g, rbox(1.45, 0.66, 0.08, 0.1), K.M('#FFF7DC', 0.8));
      const w = text3(LABELS[i], 0.36, '#1E1A4A', {flat: true, depth: 0.02, maxW: 1.25});
      w.position.z = 0.05;
      g.add(w);
      return g;
    });
    return show(t, k, aLabel + i * 5, [x, y + 0.45, z + 0.02], 1, {bob: 0, rot: [0, 0, 0.03 * (i % 2 ? 1 : -1)]});
  });
  void st;
  if (!hug)
    return (
      <Shot
        p={p}
        set="dapur"
        push={1.04}
        cam={{x: 0, y: 7.4, h: 13.2, pitch: 4}}
        actors={[
          {preset: CAST.rokiah, x: 1.55, z: -0.7, yaw: [[0, -14], [aMasak, -8]], mood: [[0, 'curious'], [aMasak - 6, 'happy']], pose: [[0, 'clasp'], [aMasak - 4, 'stir']], flip: true, look: [[0, [-0.03, 0.04]], [aMasak, [-0.02, -0.03]]]},
          {preset: CAST.aida, x: -1.6, z: -0.7, yaw: [[0, -10], [aMasak - 6, 14]], mood: [[0, 'smile'], [aMasak, 'happy']], pose: [[0, 'point'], [aMasak - 6, 'explain2']], flip: true},
        ]}
        extra={(k) => G(
          ...labels(k),
          still(once('stv2', () => stoveCounter(0.35)), [0, 0, 1.75]), still(once('cpot', () => K.pot3()), [0.35, 4.42, 1.75], 1.0),
          k > aMasak - 6 && still(once('ldl', () => K.ladle3()), [0.78 + 0.16 * Math.cos(k / 6), 6.0, 1.95 + 0.1 * Math.sin(k / 6)], 0.85, [0.15, 0, -0.32 + 0.12 * Math.cos(k / 6)]),
          smoke('stm', k, stirPos(0).map((v, i) => (i === 1 ? 5.2 : v)) as P3, {n: 7, rise: 2.6, size: 0.26, color: '#ffffff', alpha: 0.75, drift: 0.5}),
        )}
      />
    );
  return (
    <Shot
      p={p}
      set="dapur"
      push={1.06}
      cam={{x: 0, y: 7.3, h: 11.4, pitch: 3}}
      actors={[
        {preset: CAST.aida, x: -1.15, z: 0.8, yaw: 8, mood: [[0, 'smile'], [aTahu, 'joy']], pose: [[0, 'shoulder'], [aTahu - 6, 'sideHug']]},
        {preset: CAST.rokiah, x: 1.05, z: 0.9, yaw: -6, mood: [[0, 'curious'], [aTahu, 'smile'], [aSayang - 4, 'joy']], pose: [[0, 'chin'], [aTahu - 6, 'clasp']], head: [0, 0, f > aTahu ? 0.12 * ramp(f, aTahu, 12) : 0]},
      ]}
      extra={(k) => G(
        ...labels(k + 200),
        q3('d1', '#F6C945', k, aLupa, [1.75, 9.6, 0.6], 0.55, -0.15, 1, aTahu - 4),
        ...[0, 1, 2, 3, 4].map((i) => {
          const u = ((k - aTahu - i * 11) % 60) / 60;
          const on = k > aTahu + i * 11;
          const o = once(`dh${i}`, () => heart(['#EC4B77', '#FF9FC2', '#F6C945'][i % 3]));
          o.visible = on;
          return on ? still(o, [(i - 2) * 1.25 + 0.2 * Math.sin(k / 9 + i), 8.7 + 2.1 * u, 0.6 + 0.3 * (i % 2)], 0.42 * Math.min(1, u * 6) * Math.min(1, (1 - u) * 5), [0, 0, 0.2 * Math.sin(k / 8 + i)]) : null;
        }),
      )}
    />
  );
};

const Penutup: React.FC<SceneProps> = (p) => (
  <Closing3D
    p={p}
    set="studio"
    aSaya={at(p, 'Saya Doktor Azren', 4)}
    lines={[
      {a: at(p, 'jangan dibiarkan', 1.8), node: <Pill text="Lupa mengganggu hidup?" bg={C.navy} size={52} />},
      {a: at(p, 'Bawa mereka', 2.8), node: <Pill text="Bawa mereka jumpa doktor" bg={C.yellow} color={C.navy} size={52} />},
    ]}
    friends={[
      {preset: CAST.rokiah, x: -2.5, z: 0, yaw: 12, mood: 'happy', pose: [[0, 'clasp'], [at(p, 'Saya Doktor Azren', 4), 'wave']], flip: true},
      {preset: CAST.aida, x: 2.55, z: -0.1, yaw: -12, mood: 'happy', pose: 'heart'},
    ]}
  />
);

export const SCENES: Record<string, React.FC<SceneProps>> = {intro: Intro, rokiah: Rokiah, hangus: Hangus, sesat: Sesat, klinik: Klinik, statistik: Statistik, lima: Lima, satu: Satu, dua: Dua, tiga: Tiga, empat: Empat, lima5: Lima5, segera: Segera, harapan: Harapan, dapur: Dapur, penutup: Penutup};
void confetti;
void tears;
