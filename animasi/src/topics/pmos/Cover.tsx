import React from 'react';
import {CAST} from '../../avatar3d/cast';
import {Cover3D} from '../../avatar3d/Cover3D';
import {qmark} from '../../avatar3d/props';
import {monthCard} from '../../avatar3d/props3';
import {G, still} from '../../avatar3d/kit3d';

export const Cover: React.FC = () => (
  <Cover3D
    tag="Dr. Aminah"
    tagX={835}
    t={{kicker: 'NAMA BAHARU SEJAK MEI 2026', headline: ['HAID TAK', 'TERATUR?'], highlight: 'PCOS kini bernama PMOS', sub: '5 perkara yang wanita perlu tahu'}}
    stage={{
      cam: {x: 0, y: 9.85, h: 13.8, pitch: 1},
      actors: [
        {preset: CAST.balqis, x: -2.0, z: 0.1, yaw: 14, mood: 'worried', pose: 'chin', flip: true, look: [0.03, 0]},
        {preset: CAST.aminah, x: 2.05, z: 0, yaw: -12, mood: 'smile', pose: 'clasp'},
      ],
      extra: () => G(still(monthCard('#E4629F', 9), [0.02, 5.05, 1.9], 0.8, [0, 0, -0.05]), still(qmark(), [0.62, 6.55, 1.6], 0.42, [0, -0.2, -0.2])),
    }}
  />
);
