// VIDEO 01 31 Dis: PMOS, dahulu PCOS (Cik Balqis, 27). Semua muka = avatar 3D yang dibina dengan kod.
import React from 'react';
import * as THREE from 'three';
import {CAST} from '../../avatar3d/cast';
import {clamp01, confetti, G, lerp, once, P3, plaque, pop, pulse, ramp, show, Shot, still} from '../../avatar3d/kit3d';
import {walkLegs} from '../../avatar3d/poses';
import {heart, qmark} from '../../avatar3d/props';
import * as K from '../../avatar3d/props3';
import * as Q from '../../avatar3d/props4';
import {Stamp} from '../_kit/kit';
import {at, C, Closing3D, Five3D, Mid, Name, Pill, row3, SceneProps, tag3, tick3, useCurrentFrame} from '../_kit3d/shared';

/** Papan nama yang berputar: muka depan -> belakang pada bingkai `aFlip`. */
const board = (key: string, front: string, back: string, f: number, a: number, aFlip: number, pos: P3, s: number, out?: number) => {
  const g = once(`sign|${key}`, () => Q.flipSign(front, back));
  (g.userData.board as THREE.Object3D).rotation.x = Math.PI * pop(f, aFlip, 15);
  return show(g, f, a, pos, s, {out, bob: 0.05});
};
const miss = (m: string, w = 1.55) =>
  once(`miss|${m}`, () => {
    const x = still(K.cross3(), [0.52, -0.58, 0.32], 0.5);
    return G(K.dayCard('?', m, '#E4629F', w, w * 1.08, '#9A93BE'), x);
  });
type Item = {icon: () => THREE.Object3D; label: string; s: number; a: number; at?: P3; em?: number};
/** Tiga plak sebaris di atas kepala orang dewasa. */
const row = (key: string, k: number, items: Item[], y = 10.85, out?: number) =>
  items.map((it, i) => show(plaque(key, it.icon, it.label, {w: 2.24, h: 2.3, s: it.s, at: it.at ?? [0, 0.38, 0.45], em: it.em ?? 0.38}), k, it.a, [(i - (items.length - 1) / 2) * 2.45, y, 0.4], 1, {seed: i * 2, rot: [0, ((items.length - 1) / 2 - i) * 0.1, 0], out}));
const clip = (key: string) => still(once(`clip|${key}`, () => K.clipboard3()), [0, -0.45, 0.45], 0.62, [Math.PI * 0.62, Math.PI, 0]);

const Intro: React.FC<SceneProps> = (p) => {
  const aBulan = at(p, 'berbulan-bulan', 1.9), aMungkin = at(p, 'Mungkin', 3.6), aP = at(p, 'P-C-O-S', 4.3), aNama = at(p, 'nama baharu', 6.4);
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: 0, y: 7.9, h: 14.2, pitch: 2}}
      actors={[
        {preset: CAST.balqis, x: -1.8, z: 0.6, yaw: 8, mood: [[0, 'worried'], [aMungkin, 'curious'], [aNama, 'shock']], pose: [[0, 'chin'], [aMungkin + 4, 'clasp']], look: [[0, [0.02, 0.04]], [aMungkin, [0.04, 0.05]]]},
        {preset: CAST.aminah, x: 1.75, z: 0.2, yaw: -10, talk: true, mood: [[0, 'curious'], [aMungkin, 'smile'], [aNama, 'happy']], pose: [[0, 'explain2'], [aBulan, 'shrug'], [aMungkin, 'point'], [aNama - 5, 'explain']], flip: true},
      ]}
      extra={(k) => G(
        ...['SEP', 'OKT', 'NOV'].map((m, i) => show(miss(m), k, aBulan - 4 + i * 8, [(i - 1) * 1.85, 10.55, 0.4], 1, {seed: i, rot: [0, 0, 0.05 * (1 - i)], out: aP - 9})),
        board('in', 'PCOS', '?', k, aP - 2, aNama, [0, 10.5, 0.4], 0.88),
      )}
    />
  );
};

const Balqis: React.FC<SceneProps> = (p) => {
  const aHaid = at(p, 'Haidnya datang', 2.4), aLima = at(p, 'lima', 3.2), aEnam = at(p, 'enam', 3.8), aSahaja = at(p, 'sahaja', 4.4);
  return (
    <Shot
      p={p}
      set="ruangSiang"
      camFrames={22}
      cam={[[0, {x: -1.1, y: 7.3, h: 11.2, pitch: 2}], [aHaid - 8, {x: 0.15, y: 7.7, h: 13.2, pitch: 2}]]}
      actors={[{preset: CAST.balqis, x: -1.7, z: 0.6, yaw: [[0, 6], [aHaid - 4, 18]], mood: [[0, 'smile'], [aHaid, 'curious'], [aLima, 'worried']], pose: [[0, 'wave'], [aHaid - 8, 'chin']], look: [[0, [0, 0]], [aHaid - 4, [0.05, 0.03]]]}]}
      extra={(k) => {
        const c = once('thn', () => Q.yearCard([0, 2, 5, 7, 9, 11]));
        (c.userData.marks as THREE.Object3D[]).forEach((d, i) => d.scale.setScalar(Math.max(0.001, pop(k, i < 5 ? aLima - 6 + i * 4 : aEnam))));
        return G(show(c, k, aHaid - 3, [1.78, 8.15, 0.3], 0.86, {rot: [0, -0.12, 0.02]}), show(tag3('5–6 kali setahun', '#E5404B', 0.32), k, aSahaja, [1.72, 6.12, 0.8], 1, {bob: 0.03}));
      }}
    >
      <Name a={4} text="Cik Balqis, 27 tahun" />
    </Shot>
  );
};

const Tanda: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aJer = at(p, 'Jerawatnya', 0.1), aBulu = at(p, 'bulu halus', 1.7), aDagu = at(p, 'dagu', 3.1), aKawan = at(p, 'Kawannya', 3.9), aStres = at(p, 'Stres kerja', 5);
  if (f < aKawan - 4) {
    const a = still(once('acne', () => Q.acne3()), [0, 0, 0], 1), h = still(once('chin', () => Q.chinHair3()), [0, 0, 0], Math.max(0.001, 1));
    h.visible = f > aBulu - 4;
    return (
      <Shot
        p={p}
        set="studioPink"
        push={1.02}
        camFrames={26}
        cam={[[0, {x: 0.35, y: 7.75, h: 8.2, pitch: 0}], [aBulu - 6, {x: 0.2, y: 7.6, h: 7.0, pitch: -3}]]}
        actors={[{preset: CAST.balqis, x: -0.3, z: 0, yaw: [[0, 10], [aBulu, 4]], mood: [[0, 'sad'], [aBulu, 'worried']], pose: 'offer', hold: {R: still(once('cermin', () => Q.mirror3()), [0, -1.15, 0.1], 0.72, [Math.PI, 0, 0.1])}, look: [0.045, -0.02], wear: [a, h]}]}
        extra={(k) => G(
          pulse('jr1', k, [-0.72, 7.4, 1.5], {r: 0.62, n: 2, k: ramp(k, aJer, 6) * (1 - ramp(k, aBulu - 6, 6))}),
          pulse('jr2', k, [0.5, 7.4, 1.4], {r: 0.62, n: 2, k: ramp(k, aJer + 5, 6) * (1 - ramp(k, aBulu - 6, 6))}),
          pulse('dg', k, [-0.24, 6.86, 1.5], {r: 0.62, n: 2, color: '#F6C945', k: ramp(k, aDagu - 12, 8)}),
        )}
      />
    );
  }
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: 0, y: 7.9, h: 13.8, pitch: 2}}
      actors={[
        {preset: CAST.balqis, x: -1.7, z: 0.4, yaw: 16, mood: [[0, 'worried'], [aStres + 10, 'sad']], pose: 'clasp', look: [0.05, 0]},
        {preset: CAST.kawanBalqis, x: 1.7, z: 0.4, yaw: -16, mood: [[0, 'smile'], [aStres, 'curious']], pose: [[0, 'explain2'], [aStres - 4, 'shrug']], flip: true, talk: [[aStres - 2, aStres + 48]], look: [-0.04, 0]},
      ]}
      extra={(k) => G(show(once('stres', () => K.say3('Stres kerja\nje tu.', {tail: 'right', em: 0.52})), k, aStres - 3, [0.15, 10.45, 0.8], 1))}
    />
  );
};

const Klinik: React.FC<SceneProps> = (p) => {
  const aHaid = at(p, 'tentang haidnya', 0.8), aDarah = at(p, 'periksa darah', 1.8), aUsg = at(p, 'ultrabunyi', 3.3);
  return (
    <Shot
      p={p}
      set="klinik"
      cam={{x: 0, y: 8.55, h: 14.6, pitch: 2}}
      actors={[
        {preset: CAST.balqis, x: -1.85, z: 0.5, yaw: 14, mood: [[0, 'worried'], [aDarah, 'curious']], pose: [[0, 'explain2'], [aDarah, 'clasp']], look: [0.03, 0.01]},
        {preset: CAST.aminah, x: 1.8, z: 0.4, yaw: -14, talk: true, mood: [[0, 'smile'], [aDarah, 'serious'], [aUsg, 'smile']], pose: 'read', hold: {L: clip('kl')}, look: [[0, [-0.04, 0]], [aDarah, [0, -0.02]]]},
      ]}
      extra={(k) => G(...row('kl', k, [
        {icon: () => K.monthCard('#E4629F', 11, 2.1, 1.9), label: 'Haid', s: 0.62, a: aHaid + 8, em: 0.46},
        {icon: () => Q.bloodTube3(), label: 'Darah', s: 0.74, a: aDarah + 8, em: 0.46},
        {icon: () => Q.usg3(), label: 'Ultrabunyi', s: 0.56, a: aUsg - 3, at: [-0.08, 0.42, 0.4], em: 0.36},
      ]))}
    />
  );
};

const Nama: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aP = at(p, 'P-M-O-S', 0.9), aNama = at(p, 'nama baharu', 2), aLama = at(p, 'P-C-O-S', 2.9), aMei = at(p, 'sejak Mei', 3.9);
  if (f < aNama - 3)
    return (
      <Shot
        p={p}
        set="klinik"
        cam={{x: 0, y: 8.7, h: 14.2, pitch: 2}}
        actors={[
          {preset: CAST.balqis, x: -1.75, z: 0.5, yaw: 14, mood: [[0, 'worried'], [aP + 6, 'curious']], pose: 'clasp', look: [0.04, 0.01]},
          {preset: CAST.aminah, x: 1.75, z: 0.4, yaw: -14, talk: true, mood: 'smile', pose: 'explain2', flip: true, look: [-0.04, 0]},
        ]}
      >
        <Stamp f={f} a={aP} top="DIAGNOSIS" big="PMOS" bigSize={176} y={470} />
      </Shot>
    );
  return (
    <Shot
      p={p}
      set="studioPink"
      push={1.03}
      cam={{x: 0, y: 7.9, h: 13.6, pitch: 1}}
      actors={[{preset: CAST.aminah, x: -1.85, z: 0, yaw: 12, talk: true, mood: [[0, 'smile'], [aLama + 6, 'happy']], pose: [[0, 'explain2'], [aLama, 'present']]}]}
      extra={(k) => G(
        board('nama', 'PCOS', 'PMOS', k, aNama - 2, aLama + 6, [1.5, 9.2, 0.3], 0.78),
        show(tag3('Dulu', '#6F6A92', 0.44), k, aNama + 2, [0.1, 10.45, 0.8], 1, {out: aLama - 1, bob: 0.03, rot: [0, 0, 0.06]}),
        show(tag3('Kini', '#2BB3A3', 0.44), k, aLama + 14, [0.1, 10.45, 0.8], 1, {bob: 0.03, rot: [0, 0, 0.06]}),
        show(once('mei', () => K.dayCard('2026', 'MEI', '#E4629F', 2.5, 2.1)), k, aMei + 9, [1.75, 6.75, 0.5], 1, {rot: [0, -0.1, -0.03]}),
      )}
    >
      <Mid a={aLama + 12} y={1470}><Pill text="Sindrom Ovari Metabolik Poliendokrin" bg="#ffffff" color={C.navy} size={41} /></Mid>
    </Shot>
  );
};

const Lima: React.FC<SceneProps> = (p) => <Five3D p={p} word="PERKARA" set="studio" doctor="aminah" aFive={at(p, 'lima perkara', 0.5)} />;

/** Gelang cahaya yang naik dari kaki ke kepala: "seluruh badan". */
const scan = (key: string, f: number, x: number, z: number, k: number, color = '#F6C945') => {
  const N = 4;
  const g = once(`scan|${key}`, () => {
    const q = new THREE.Group();
    for (let i = 0; i < N; i++) {
      const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.035, 10, 72), new THREE.MeshBasicMaterial({color, transparent: true, depthWrite: false}));
      m.rotation.x = Math.PI / 2;
      q.add(m);
    }
    return q;
  });
  g.visible = k > 0.01;
  g.position.set(x, 0, z);
  g.children.forEach((c, i) => {
    const u = (f / 52 + i / N) % 1;
    c.position.y = lerp(0.2, 9.3, u);
    c.scale.setScalar(1.75 + 0.12 * Math.sin(u * Math.PI));
    ((c as THREE.Mesh).material as THREE.MeshBasicMaterial).opacity = 0.95 * k * Math.sin(Math.PI * u) ** 0.6;
  });
  return g;
};
const Satu: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKenapa = at(p, 'Kenapa', 0.8), aSebab = at(p, 'Sebab', 2.7), aOvari = at(p, 'ovari semata', 4.2), aHor = at(p, 'Hormon', 5.6), aMet = at(p, 'metabolisme', 6.3), aBadan = at(p, 'seluruh badan', 7.1);
  if (f >= aHor - 5)
    return (
      <Shot
        p={p}
        set="studioTeal"
        push={1.02}
        cam={{x: 0, y: 6.5, h: 13.8, pitch: 1}}
        actors={[{preset: CAST.balqis, x: 0, z: 0.2, yaw: [[0, 0], [aMet, 8], [aBadan, 0]], mood: [[0, 'curious'], [aBadan, 'shock']], pose: [[0, 'clasp'], [aBadan - 4, 'explain']], look: [[0, [-0.04, 0]], [aMet, [0.04, 0]], [aBadan, [0, -0.03]]]}]}
        extra={(k) => G(
          show(plaque('hm', () => Q.hormone3(), 'Hormon', {w: 2.16, h: 2.3, s: 0.74, at: [0, 0.3, 0.4], em: 0.46}), k, aHor - 2, [-2.42, 7.2, 0.5], 1, {seed: 1, rot: [0, 0.14, 0]}),
          show(plaque('hm', () => Q.metab3(), 'Metabolisme', {w: 2.16, h: 2.3, s: 0.74, at: [0, 0.3, 0.4], em: 0.31}), k, aMet - 2, [2.42, 7.2, 0.5], 1, {seed: 2, rot: [0, -0.14, 0]}),
          scan('bd', k, 0, 0.2, ramp(k, aBadan - 6, 10)),
        )}
      />
    );
  if (f < aSebab - 4)
    return (
      <Shot
        p={p}
        set="studioPink"
        push={1.03}
        cam={{x: 0, y: 7.7, h: 13.0, pitch: 1}}
        actors={[{preset: CAST.aminah, x: -1.75, z: 0, yaw: 12, talk: true, mood: [[0, 'smile'], [aKenapa, 'curious']], pose: [[0, 'explain2'], [aKenapa, 'chin']]}]}
        extra={(k) => G(
          board('satu', 'PCOS', 'PMOS', k, 2, aKenapa + 14, [1.5, 9.0, 0.3], 0.72),
          show(once('q1', () => qmark('#F6C945')), k, aKenapa, [1.65, 6.7, 0.5], 1.3, {rot: [0, 0, -0.08]}),
        )}
      />
    );
  return (
    <Shot
      p={p}
      set="studioPink"
      push={1.03}
      cam={{x: 0, y: 7.7, h: 13.0, pitch: 1}}
      actors={[{preset: CAST.aminah, x: -1.85, z: 0, yaw: 12, talk: true, mood: 'serious', pose: [[0, 'explain2'], [aOvari - 14, 'stop'], [aOvari + 6, 'present']]}]}
      extra={(k) => G(
        show(once('ov1', () => Q.ovary3()), k, aSebab, [1.6, 8.6, 0.3], 1.14, {rot: [0, -0.12, 0]}),
        show(tag3('Bukan ovari sahaja', '#E5404B', 0.33), k, aOvari - 12, [1.48, 6.75, 0.7], 1, {bob: 0.03}),
      )}
    />
  );
};

const Dua: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aTak = at(p, 'Tak semestinya', 0.7), aSista = at(p, 'sista', 1.8), aDok = at(p, 'Doktor menilai', 2.7), aCorak = at(p, 'corak haid', 3.6), aHor = at(p, 'hormon', 4.3), aOv = at(p, 'dan ovari', 4.9), aUsg = at(p, 'Ultrabunyi', 5.9), aCukup = at(p, 'tak cukup', 7);
  if (f < aDok - 4)
    return (
      <Shot
        p={p}
        set="studioTeal"
        push={1.03}
        cam={{x: 0, y: 7.7, h: 13.0, pitch: 1}}
        actors={[{preset: CAST.aminah, x: -1.85, z: 0, yaw: 12, talk: true, mood: [[0, 'smile'], [aTak, 'curious']], pose: [[0, 'explain2'], [aTak - 2, 'shrug']], head: [0, 0.2 * Math.sin(f * 0.42) * ramp(f, aTak - 2, 6), 0]}]}
        extra={(k) => G(
          show(once('ov2', () => Q.ovary3(true)), k, 3, [1.6, 8.6, 0.3], 1.14, {rot: [0, -0.12, 0]}),
          pulse('ss1', k, [0.42, 8.5, 1.0], {r: 0.62, n: 2, color: '#8FD3FF', k: ramp(k, aSista - 8, 6)}),
          pulse('ss2', k, [2.77, 8.5, 1.0], {r: 0.62, n: 2, color: '#8FD3FF', k: ramp(k, aSista - 8, 6)}),
          show(tag3('Tak semestinya', '#6157C5', 0.36), k, aTak, [1.55, 6.8, 0.7], 1, {bob: 0.03}),
        )}
      />
    );
  if (f < aUsg - 4)
    return (
      <Shot
        p={p}
        set="studioTeal"
        push={1.02}
        cam={{x: 0, y: 8.5, h: 14.6, pitch: 1}}
        actors={[{preset: CAST.aminah, x: 0, z: 0.5, talk: true, mood: 'smile', pose: 'read', hold: {L: clip('dua')}, yaw: [[0, 0], [aCorak, -8], [aHor, 0], [aOv, 8]], look: [[0, [0, -0.03]], [aCorak, [-0.03, 0.04]], [aHor, [0, 0.05]], [aOv, [0.03, 0.04]]]}]}
        extra={(k) => G(...row('dua', k, [
          {icon: () => K.monthCard('#E4629F', 11, 2.1, 1.9), label: 'Corak haid', s: 0.62, a: aCorak - 2, em: 0.36},
          {icon: () => Q.hormone3(), label: 'Hormon', s: 0.7, a: aHor - 2, at: [0, 0.32, 0.4], em: 0.44},
          {icon: () => Q.ovary3(true), label: 'Ovari', s: 0.66, a: aOv + 3, at: [0, 0.46, 0.4], em: 0.46},
        ]))}
      />
    );
  return (
    <Shot
      p={p}
      set="studioTeal"
      push={1.03}
      cam={{x: 0, y: 7.7, h: 13.0, pitch: 1}}
      actors={[{preset: CAST.aminah, x: -1.9, z: 0, yaw: 12, talk: true, mood: 'serious', pose: [[0, 'explain2'], [aCukup - 6, 'stop']]}]}
      extra={(k) => G(
        show(once('usgB', () => Q.usg3()), k, aUsg - 2, [1.32, 8.35, 0.3], 1.0, {rot: [0, -0.14, 0]}),
        show(tag3('Tak cukup', '#E5404B', 0.5), k, aCukup, [1.42, 6.25, 0.8], 1, {bob: 0.03}),
      )}
    />
  );
};

/** Titis darah dengan kiub gula. */
const sugar = () => {
  const g = new THREE.Group();
  g.add(still(Q.drop3('#E5404B', 0.78), [-0.12, 0.05, 0]));
  ([[0.5, -0.42, 0.45, 0.2], [0.18, -0.5, 0.7, -0.25], [0.42, -0.06, 0.6, 0.5]] as const).forEach(([x, y, z, r]) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.34, 0.34), new THREE.MeshStandardMaterial({color: '#ffffff', roughness: 0.85}));
    still(m, [x, y, z], 1, [0.3, r, r * 0.6]);
    m.castShadow = true;
    g.add(m);
  });
  return g;
};
const pressure = () => {
  const g = new THREE.Group();
  g.add(still(heart('#E5404B'), [-0.18, 0, 0], 0.86), still(K.arrowUp3('#F6C945'), [0.52, -0.12, 0.4], 0.52));
  return g;
};
const Tiga: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aKm = at(p, 'kencing manis', 1.3), aDt = at(p, 'darah tinggi', 2.1), aNaik = at(p, 'meningkat', 2.8), aJadi = at(p, 'Jadi', 3.7), aGula = at(p, 'periksa gula', 4.3), aTek = at(p, 'tekanan darah', 5.3);
  if (f < aJadi - 4)
    return (
      <Shot
        p={p}
        set="studioRed"
        push={1.03}
        cam={{x: 0, y: 7.7, h: 13.0, pitch: 1}}
        actors={[{preset: CAST.balqis, x: -1.85, z: 0, yaw: 12, mood: [[0, 'curious'], [aKm, 'worried']], pose: [[0, 'clasp'], [aNaik - 4, 'heart']], look: [0.05, 0.02]}]}
        extra={(k) => G(
          show(row3('ris', sugar, 'Kencing\nmanis', {w: 3.5, h: 1.75, s: 0.72, em: 0.42}), k, aKm - 2, [1.58, 9.2, 0.3], 1, {seed: 1, rot: [0, -0.08, 0]}),
          show(row3('ris', pressure, 'Darah\ntinggi', {w: 3.5, h: 1.75, s: 0.72, em: 0.42}), k, aDt - 2, [1.58, 7.15, 0.3], 1, {seed: 2, rot: [0, -0.08, 0]}),
          show(once('naik', () => K.arrowUp3('#F6C945')), k, aNaik - 2, [1.55, 5.5 + 0.08 * Math.sin(k * 0.3), 0.8], 0.66, {bob: 0}),
        )}
      />
    );
  return (
    <Shot
      p={p}
      set="studioTeal"
      push={1.02}
      cam={{x: 0, y: 8.5, h: 14.6, pitch: 1}}
      actors={[{preset: CAST.aminah, x: 0, z: 0.5, talk: true, yaw: [[0, 0], [aGula, -8], [aTek, 8]], mood: [[0, 'smile'], [aTek, 'happy']], pose: [[0, 'explain'], [aGula - 3, 'explain2'], [aTek + 6, 'thumbs']], look: [[0, [0, 0]], [aGula, [-0.03, 0.04]], [aTek, [0.03, 0.04]]]}]}
      extra={(k) => G(
        show(plaque('cek', () => Q.gluco3(), 'Gula', {w: 2.9, h: 2.75, s: 0.7, at: [0, 0.22, 0.42], em: 0.5}), k, aGula + 4, [-1.75, 10.75, 0.3], 1, {seed: 1, rot: [0, 0.08, 0]}),
        show(plaque('cek', () => Q.bp3(), 'Tekanan\ndarah', {w: 2.9, h: 2.75, s: 0.82, at: [0, 0.52, 0.42], em: 0.42}), k, aTek - 2, [1.75, 10.75, 0.3], 1, {seed: 2, rot: [0, -0.08, 0]}),
        tick3('ck1', k, aGula + 16, [-0.62, 9.7, 1.0], true, 0.62), tick3('ck2', k, aTek + 14, [2.88, 9.7, 1.0], true, 0.62),
      )}
    />
  );
};

const Empat: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aBelum = at(p, 'penawar', 1.4), aKawal = at(p, 'boleh dikawal', 2.5), aMakan = at(p, 'Makan sihat', 3.7), aAktif = at(p, 'aktif bergerak', 4.7), aBerat = at(p, 'walaupun berat', 6.3), aTurun = at(p, 'tak turun', 7.1), aUbat = at(p, 'Ubat pula', 8), aAnda = at(p, 'keperluan anda', 9.1);
  if (f < aMakan - 4)
    return (
      <Shot
        p={p}
        set="studioWarm"
        push={1.03}
        cam={{x: 0, y: 7.7, h: 13.0, pitch: 1}}
        actors={[{preset: CAST.aminah, x: -1.85, z: 0, yaw: 12, talk: true, mood: [[0, 'smile'], [aBelum - 6, 'serious'], [aKawal, 'happy']], pose: [[0, 'explain2'], [aKawal, 'thumbs']]}]}
        extra={(k) => G(
          show(row3('kw', () => K.capsule3(), 'Penawar', {w: 3.5, h: 1.75, s: 0.62, em: 0.4, dx: -0.1}), k, aBelum - 6, [1.58, 9.2, 0.3], 1, {seed: 1, rot: [0, -0.08, 0]}),
          tick3('kwx', k, aBelum + 8, [2.85, 8.5, 1.0], false, 0.7),
          show(row3('kw', () => Q.shield3(), 'Boleh\ndikawal', {w: 3.5, h: 1.75, s: 0.66, em: 0.42, bg: '#EAFBF6'}), k, aKawal - 2, [1.58, 7.1, 0.3], 1, {seed: 2, rot: [0, -0.08, 0]}),
        )}
      />
    );
  if (f < aUbat - 4) {
    const berat = f >= aBerat - 5;
    return (
      <Shot
        p={p}
        set="studioWarm"
        push={1.02}
        cam={{x: 0, y: 8.5, h: 14.6, pitch: 1}}
        actors={[{preset: CAST.balqis, x: 0, z: 0.5, yaw: [[0, 0], [aMakan, -8], [aAktif, 8], [aBerat, 0]], mood: [[0, 'smile'], [aAktif, 'happy'], [aBerat, 'curious'], [aTurun + 6, 'joy']], pose: [[0, 'explain2'], [aAktif, 'azam'], [aBerat - 4, 'clasp'], [aTurun + 5, 'cheer']], look: [[0, [0, 0]], [aMakan, [-0.03, 0.04]], [aAktif, [0.03, 0.04]], [aBerat, [0, 0.05]]]}]}
        extra={(k) => {
          const s = once('timbang', () => Q.scale3());
          (s.userData.needle as THREE.Object3D).rotation.z = 0.05 + 0.16 * Math.sin(k * 0.55) * Math.exp(-Math.max(0, k - aBerat) / 14);
          return G(
            show(plaque('sihat', () => K.plate3(), 'Makan sihat', {w: 2.9, h: 2.75, s: 1.02, at: [0, 0.34, 0.42], em: 0.42}), k, aMakan - 2, [-1.75, 10.75, 0.3], 1, {seed: 1, rot: [0, 0.08, 0], out: aBerat - 8}),
            show(plaque('sihat', () => Q.shoes3(), 'Aktif bergerak', {w: 2.9, h: 2.75, s: 1.0, at: [0, 0.4, 0.42], em: 0.36}), k, aAktif - 2, [1.75, 10.75, 0.3], 1, {seed: 2, rot: [0, -0.08, 0], out: aBerat - 8}),
            berat && show(s, k, aBerat, [0, 11.0, 0.3], 1.12),
            berat && show(tag3('Tetap membantu', '#2BB3A3', 0.42), k, aTurun + 6, [0, 9.75, 1.0], 1, {bob: 0.03}),
          );
        }}
      />
    );
  }
  return (
    <Shot
      p={p}
      set="klinik"
      cam={{x: 0, y: 8.3, h: 14.0, pitch: 2}}
      actors={[
        {preset: CAST.balqis, x: -1.8, z: 0.5, yaw: 14, mood: 'smile', pose: 'clasp', look: [0.04, 0.01]},
        {preset: CAST.aminah, x: 1.75, z: 0.4, yaw: -14, talk: true, mood: [[0, 'smile'], [aAnda, 'happy']], pose: [[0, 'read'], [aAnda - 4, 'explain2']], hold: {L: f < aAnda ? clip('ubat') : null}, look: [-0.03, 0]},
      ]}
      extra={(k) => G(show(row3('ubat', () => K.capsule3(), 'Ubat ikut\nkeperluan', {w: 4.3, h: 1.75, s: 0.72, em: 0.44, dx: -0.06}), k, aUbat, [0, 10.75, 0.4], 1), tick3('ubt', k, aAnda, [2.05, 10.05, 1.1], true, 0.66))}
    />
  );
};

/** Bayi berbedung dalam dukungan. */
const Bayi5: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aHamil = at(p, 'boleh hamil', 1.3), aRamai = at(p, 'Ramai berjaya', 2.3), aSemula = at(p, 'semula jadi', 3.8), aBantu = at(p, 'bantuan doktor', 5.2);
  const rock = 0.05 * Math.sin(f * 0.1);
  return (
    <Shot
      p={p}
      set="ruangSiang"
      camFrames={26}
      cam={[[0, {x: -0.6, y: 7.5, h: 11.6, pitch: 2}], [aRamai - 4, {x: 0, y: 8.4, h: 14.2, pitch: 2}]]}
      actors={[
        {preset: CAST.ibuBayi, x: -1.3, z: 0.3, yaw: 8, mood: [[0, 'smile'], [aHamil, 'joy'], [aRamai + 8, 'happy']], pose: 'cradle', head: [0.1, 0.05, 0.04], look: [0.02, -0.05]},
        {preset: CAST.bapaBayi, x: 1.45, z: 0, yaw: -16, mood: [[0, 'happy'], [aHamil, 'joy'], [aRamai + 8, 'happy']], pose: [[0, 'clasp'], [aSemula, 'thumbs']], look: [-0.05, -0.04]},
        {preset: CAST.bayi, x: -0.28 + rock * 0.4, y: 5.35, z: 1.68, scale: 0.39, yaw: 0, tilt: [0, 60 + rock * 40], mood: 'calm', pose: 'down', noShadow: true, carry: [once('bedung', () => Q.swaddle3())]},
      ]}
      extra={(k) => G(
        ...[0, 1, 2].map((i) => show(once(`hb${i}`, () => heart(['#EC4B77', '#FF9FC2', '#F6C945'][i])), k, aHamil + i * 5, ([[-2.55, 9.3, 0.6], [-1.2, 10.2, 0.4], [0.1, 9.75, 0.9]] as P3[])[i], 0.42, {seed: i, rot: [0, 0, 0.16 * (1 - i)], out: aSemula - 10})),
        show(row3('jln', () => heart('#EC4B77'), 'Semula\njadi', {w: 3.3, h: 1.6, s: 0.62, em: 0.4}), k, aSemula - 3, [-1.95, 10.95, 0.4], 1, {seed: 1, rot: [0, 0.06, 0]}),
        show(row3('jln', () => K.clipboard3(), 'Bantuan\ndoktor', {w: 3.5, h: 1.6, s: 0.62, em: 0.4}), k, aBantu - 3, [1.85, 10.95, 0.4], 1, {seed: 2, rot: [0, -0.06, 0]}),
      )}
    />
  );
};

/** Tiga kad bulan bertindih, setiap satu dengan tanda pangkah. */
const tigaBulan = () => {
  const g = new THREE.Group();
  [0, 1, 2].forEach((i) => g.add(still(K.monthCard('#E4629F', -1, 1.5, 1.4), [-0.42 + i * 0.42, 0.3 - i * 0.24, i * 0.34], 1, [0, 0, 0.06 * (1 - i)])));
  g.add(still(K.cross3(), [0.5, -0.4, 1.0], 0.75));
  return g;
};
const Doktor: React.FC<SceneProps> = (p) => {
  const aTiga = at(p, 'haid tak datang', 1.1), aDarah = at(p, 'darah terlalu', 3.6), aHamil = at(p, 'mungkin hamil', 5.3), aUjian = at(p, 'ujian dahulu', 6.5);
  const r = (k: number, i: number, icon: () => THREE.Object3D, label: string, a: number, s: number, dy = 0) => show(row3('dk', icon, label, {w: 3.6, h: 1.7, s, em: 0.36, dx: -0.08, dy}), k, a, [1.62, 9.75 - i * 1.95, 0.4], 1, {seed: i, rot: [0, -0.08, 0]});
  return (
    <Shot
      p={p}
      set="studioRed"
      push={1.02}
      cam={{x: 0, y: 7.8, h: 13.6, pitch: 1}}
      actors={[{preset: CAST.aminah, x: -2.05, z: 0, yaw: 12, talk: true, mood: [[0, 'serious'], [aHamil, 'smile']], pose: [[0, 'explain2'], [aTiga - 4, 'present'], [aHamil - 4, 'explain2']]}]}
      extra={(k) => G(
        r(k, 0, tigaBulan, 'Tak datang\n3 kali', aTiga + 4, 0.43),
        r(k, 1, () => G(still(Q.drop3('#E5404B', 0.8), [0, 0, 0]), still(Q.drop3('#E5404B', 0.4), [0.72, -0.36, 0.2])), 'Darah terlalu\nbanyak', aDarah - 2, 0.56, -0.05),
        r(k, 2, () => Q.pregTest3(), 'Mungkin hamil?\nUjian dahulu', aHamil - 2, 0.62),
        tick3('uji', k, aUjian + 2, [3.05, 5.1, 1.1], true, 0.56),
      )}
    >
      <Mid a={at(p, 'Jumpa doktor', 0.1)} y={1500}><Pill text="JUMPA DOKTOR KALAU…" bg={C.yellow} color={C.navy} size={52} /></Mid>
    </Shot>
  );
};

const Harapan: React.FC<SceneProps> = (p) => {
  const f = useCurrentFrame();
  const aUbat = at(p, 'dan makan ubat', 2.1), aBulan = at(p, 'Beberapa bulan', 4.5), aTeratur = at(p, 'lebih teratur', 6.4);
  if (f < aUbat - 3) {
    const ph = f * 0.26;
    const s = Math.sin(ph);
    return (
      <Shot
        p={p}
        set="jalanSenja"
        push={1.0}
        cam={{x: lerp(-0.5, 0.5, clamp01(f / 60)), y: 6.7, h: 13.2, pitch: 2}}
        actors={[{preset: CAST.balqis, x: lerp(-1.5, 1.0, clamp01(f / 62)), z: 0.6, y: 0.09 * Math.abs(Math.cos(ph)), yaw: 26, mood: 'happy', legs: walkLegs(ph, 1.05), pose: {
          R: {w: [1.36, 4.05 + 0.12 * Math.max(0, -s), 0.15 - 0.62 * s], dir: [0, -0.8, 0.45 - 0.5 * s], palm: [-1, 0, 0], pole: [0.6, 0, -1], hand: 'half'},
          L: {w: [1.36, 4.05 + 0.12 * Math.max(0, s), 0.15 + 0.62 * s], dir: [0, -0.8, 0.45 + 0.5 * s], palm: [-1, 0, 0], pole: [0.6, 0, -1], hand: 'half'},
          lean: [0.05, 0.06 * s, 0], head: [0, 0, 0.02 * s],
        }}]}
      />
    );
  }
  if (f < aBulan - 4)
    return (
      <Shot
        p={p}
        set="ruangSiang"
        cam={{x: 0.1, y: 7.7, h: 12.6, pitch: 2}}
        actors={[{preset: CAST.balqis, x: -1.3, z: 0.4, yaw: 10, mood: 'smile', pose: 'offer', hold: {R: still(once('gelas', () => Q.milk3('#9ED8F7')), [0.02, 0.06, 0.34], 0.9, [Math.PI, 0, 0])}, look: [0.04, 0.03]}]}
        extra={(k) => G(
          show(plaque('ubt', () => K.capsule3(), 'Ubat', {w: 2.7, h: 2.6, s: 1.05, at: [0, 0.34, 0.45], em: 0.52}), k, aUbat + 4, [1.75, 8.1, 0.3], 1, {rot: [0, -0.1, 0]}),
          tick3('nas', k, at(p, 'nasihat doktor', 3.4), [2.85, 7.0, 1.0], true, 0.8),
        )}
      />
    );
  return (
    <Shot
      p={p}
      set="ruangSiang"
      cam={{x: 0.05, y: 7.8, h: 13.4, pitch: 2}}
      actors={[{preset: CAST.balqis, x: -1.62, z: 0.6, yaw: 14, mood: [[0, 'curious'], [aTeratur - 6, 'joy']], pose: [[0, 'chin'], [aTeratur - 8, 'cheer']], look: [0.05, 0.03]}]}
      extra={(k) => {
        const c = once('thn2', () => Q.yearCard([0, 3, 5, 6, 7, 8, 9, 10, 11], 'SETAHUN', 3.7, 3.5, '#2BB3A3'));
        (c.userData.marks as THREE.Object3D[]).forEach((d, i) => d.scale.setScalar(Math.max(0.001, pop(k, i < 2 ? aBulan + 6 : aBulan + 14 + (i - 1) * 5))));
        return G(show(c, k, aBulan - 2, [1.72, 8.2, 0.3], 0.88, {rot: [0, -0.12, 0.02]}), tick3('ter', k, aTeratur, [2.95, 6.75, 1.1], true, 0.8), confetti('har', k, aTeratur, [0.4, 8.6, 0.4], 60));
      }}
    />
  );
};

const Penutup: React.FC<SceneProps> = (p) => {
  const aSaya = at(p, 'Saya Doktor', 3.8);
  return (
    <Closing3D
      p={p}
      doctor="aminah"
      set="studioPink"
      aSaya={aSaya}
      azPose={[[0, 'explain2'], [aSaya - 6, 'heart']]}
      lines={[
        {a: at(p, 'bukan perkara', 1), node: <Pill text="Haid tak teratur bukan remeh" bg="#ffffff" color={C.navy} size={50} />},
        {a: at(p, 'Jangan malu', 2.4), node: <Pill text="Jangan malu bertanya" bg={C.yellow} color={C.navy} size={54} />},
      ]}
      friends={[
        {preset: CAST.balqis, x: -2.5, z: -0.2, yaw: 12, mood: 'happy', pose: [[0, 'clasp'], [aSaya, 'heart']], flip: true},
        {preset: CAST.kawanBalqis, x: 2.5, z: -0.2, yaw: -12, mood: 'happy', pose: [[0, 'clasp'], [aSaya, 'thumbs']]},
      ]}
    />
  );
};

export const SCENES: Record<string, React.FC<SceneProps>> = {intro: Intro, balqis: Balqis, tanda: Tanda, klinik: Klinik, nama: Nama, lima: Lima, satu: Satu, dua: Dua, tiga: Tiga, empat: Empat, lima5: Bayi5, doktor: Doktor, harapan: Harapan, penutup: Penutup};
