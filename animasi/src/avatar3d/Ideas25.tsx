// Konsep kulit 3D untuk tiga video 25 Dis (peringkat idea). Selepas "OK jana", dipindahkan ke src/topics/<id>/Cover.tsx.
import React from 'react';
import * as THREE from 'three';
import {CAST} from './cast';
import {Cover3D} from './Cover3D';
import {backpack, banSign, cigarette, heart, qmark} from './props';

const at = (o: THREE.Object3D, p: [number, number, number], s = 1, r: [number, number, number] = [0, 0, 0]) => {
  o.position.set(...p);
  o.scale.setScalar(s);
  o.rotation.set(...r);
  return o;
};
const group = (...o: THREE.Object3D[]) => {
  const g = new THREE.Group();
  g.add(...o);
  return g;
};

export const Idea1: React.FC = () => (
  <Cover3D
    tagX={800}
    t={{kicker: 'AZAM TAHUN BAHARU', headline: ['BERHENTI', 'MEROKOK'], highlight: 'Kenapa azam selalu tewas?', sub: '5 perkara yang perlu anda tahu'}}
    stage={{
      cam: {x: 0, y: 9.95, h: 13.6, pitch: 1},
      actors: [
        {preset: CAST.zaki, x: -1.85, z: -0.1, yaw: 14, mood: 'worried', pose: 'cough', flip: true},
        {preset: CAST.azren, x: 1.85, z: -0.1, yaw: -10, mood: 'smile', pose: 'heart'},
      ],
      extra: () => group(at(cigarette(), [0, 5.75, 1.7], 0.6, [0, 0, 0.55]), at(banSign(), [0, 5.75, 2.0], 1.0)),
    }}
  />
);
export const Idea2: React.FC = () => (
  <Cover3D
    tagX={880}
    t={{kicker: 'MAK ASYIK LUPA?', headline: ['DEMENSIA'], highlight: 'Bukan sekadar pelupa', sub: '5 perkara yang keluarga perlu tahu'}}
    stage={{
      cam: {x: 0, y: 9.3, h: 13.4, pitch: 1},
      actors: [
        {preset: CAST.aida, x: -2.35, z: -0.5, yaw: 24, mood: 'worried', pose: 'heart'},
        {preset: CAST.azren, x: 2.3, z: -0.9, yaw: -14, mood: 'smile', pose: 'clasp'},
        {preset: CAST.rokiah, x: 0, z: 0.9, yaw: -4, mood: 'worried', pose: 'chin', look: [0.03, 0.04]},
      ],
      extra: () => group(at(qmark(), [0.72, 9.35, 0.6], 0.6, [0, -0.2, -0.22]), at(qmark('#E4629F'), [-0.95, 9.5, 0.3], 0.46, [0, 0.2, 0.25]), at(qmark('#B9A6FF'), [-0.1, 9.85, -0.2], 0.4)),
    }}
  />
);
export const Idea3: React.FC = () => (
  <Cover3D
    tagX={850}
    t={{kicker: 'SEKOLAH BUKA 4 JANUARI', headline: ['TAKUT KE', 'SEKOLAH?'], highlight: 'Anak bukan mengada', sub: '5 cara membantu anak'}}
    stage={{
      cam: {x: 0, y: 9.85, h: 14.2, pitch: 1},
      actors: [
        {preset: CAST.ibuDamia, x: -2.25, z: -0.5, yaw: 14, mood: 'worried', pose: 'childShoulder', look: [0.03, -0.03]},
        {preset: CAST.azren, x: 2.45, z: -0.9, yaw: -16, mood: 'smile', pose: 'clasp', look: [-0.03, -0.02]},
        {preset: CAST.damia, x: 0.28, z: 1.1, yaw: -4, mood: 'sad', pose: 'belly', scale: 1.1},
      ],
      extra: () => group(at(backpack(), [0.28, 0, 1.1], 1.1, [0, -0.07, 0]), at(heart(), [0.05, 8.7, 0.2], 0.42, [0, 0, 0.12])),
    }}
  />
);
