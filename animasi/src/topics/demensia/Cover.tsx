import React from 'react';
import {CAST} from '../../avatar3d/cast';
import {Cover3D} from '../../avatar3d/Cover3D';
import {qmark} from '../../avatar3d/props';
import {G, still} from '../../avatar3d/kit3d';

export const Cover: React.FC = () => (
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
      extra: () => G(still(qmark(), [0.72, 9.35, 0.6], 0.6, [0, -0.2, -0.22]), still(qmark('#E4629F'), [-0.95, 9.5, 0.3], 0.46, [0, 0.2, 0.25]), still(qmark('#B9A6FF'), [-0.1, 9.85, -0.2], 0.4)),
    }}
  />
);
