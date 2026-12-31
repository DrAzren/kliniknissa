import React from 'react';
import {CAST} from '../../avatar3d/cast';
import {Cover3D} from '../../avatar3d/Cover3D';
import {cloud3} from '../../avatar3d/props3';
import {G, still} from '../../avatar3d/kit3d';

export const Cover: React.FC = () => (
  <Cover3D
    tag="Dr. Aminah"
    tagX={860}
    t={{kicker: 'PAGI SEKOLAH KELAM-KABUT?', headline: ['ASYIK', 'MARAH ANAK?'], highlight: 'Lepas tu menyesal', sub: '5 cara tenangkan diri'}}
    stage={{
      cam: {x: 0, y: 9.75, h: 14, pitch: 1},
      actors: [
        {preset: CAST.intan, x: -2.3, z: -0.4, yaw: 16, mood: 'angry', pose: 'hips', look: [0.03, -0.03]},
        {preset: CAST.aminah, x: 2.45, z: -0.8, yaw: -16, mood: 'smile', pose: 'explain2', flip: true, look: [-0.03, 0]},
        {preset: CAST.harith, x: 0.25, z: 1.1, yaw: -6, mood: 'sad', pose: 'ears', scale: 1.02},
      ],
      extra: () => G(still(cloud3('#7A2F55'), [-0.72, 9.55, -0.9], 0.72, [0, 0, -0.06])),
    }}
  />
);
