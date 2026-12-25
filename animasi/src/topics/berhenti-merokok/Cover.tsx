import React from 'react';
import {CAST} from '../../avatar3d/cast';
import {Cover3D} from '../../avatar3d/Cover3D';
import {banSign, cigarette} from '../../avatar3d/props';
import {G, still} from '../../avatar3d/kit3d';

export const Cover: React.FC = () => (
  <Cover3D
    tagX={800}
    t={{kicker: 'AZAM TAHUN BAHARU', headline: ['BERHENTI', 'MEROKOK'], highlight: 'Kenapa azam selalu tewas?', sub: '5 perkara yang perlu anda tahu'}}
    stage={{
      cam: {x: 0, y: 9.95, h: 13.6, pitch: 1},
      actors: [
        {preset: CAST.zaki, x: -1.85, z: -0.1, yaw: 14, mood: 'worried', pose: 'cough', flip: true},
        {preset: CAST.azren, x: 1.85, z: -0.1, yaw: -10, mood: 'smile', pose: 'heart'},
      ],
      extra: () => G(still(cigarette(), [0, 5.75, 1.7], 0.6, [0, 0, 0.55]), still(banSign(), [0, 5.75, 2.0], 1.0)),
    }}
  />
);
