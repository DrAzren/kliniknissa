import React from 'react';
import {CAST} from '../../avatar3d/cast';
import {Cover3D} from '../../avatar3d/Cover3D';
import {eyeChart3, glasses3} from '../../avatar3d/props3';
import {G, still} from '../../avatar3d/kit3d';

export const Cover: React.FC = () => (
  <Cover3D
    tag="Dr. Aminah"
    tagX={835}
    t={{kicker: 'SEKOLAH BUKA 4 JANUARI', headline: ['ANAK RABUN', 'JAUH?'], highlight: 'Cermin mata tak rosakkan mata', sub: '5 perkara ibu bapa perlu tahu'}}
    stage={{
      cam: {x: 0, y: 9.55, h: 13.6, pitch: 1},
      actors: [
        {preset: CAST.alya, x: -1.2, z: 1.0, yaw: 4, mood: 'squint', pose: 'down', scale: 1.12},
        {preset: CAST.aminah, x: 1.95, z: -0.4, yaw: -14, mood: 'smile', pose: 'offer', flip: true, look: [-0.03, -0.01]},
      ],
      extra: () => G(still(eyeChart3(), [-2.55, 8.02, -1.8], 0.98, [0, 0.16, 0.02]), still(glasses3(), [0.95, 5.75, 2.0], 0.66, [0.12, -0.32, -0.06])),
    }}
  />
);
