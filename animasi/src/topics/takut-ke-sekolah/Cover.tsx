import React from 'react';
import {CAST} from '../../avatar3d/cast';
import {Cover3D} from '../../avatar3d/Cover3D';
import {backpack, heart} from '../../avatar3d/props';
import {G, still} from '../../avatar3d/kit3d';

export const Cover: React.FC = () => (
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
      extra: () => G(still(backpack(), [0.28, 0, 1.1], 1.1, [0, -0.07, 0]), still(heart(), [0.05, 8.7, 0.2], 0.42, [0, 0, 0.12])),
    }}
  />
);
