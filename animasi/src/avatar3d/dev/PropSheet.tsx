// Helaian semakan prop, pose dan set (tidak masuk video): npx tsx scripts/shots.ts --id=PropSheet --frames=0,1,2
import React from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import type {Actor} from '../actor';
import {CAST} from '../cast';
import {G, once, still} from '../kit3d';
import * as Q from '../props4';
import {Stage3D} from '../Stage3D';

const P: [string, () => THREE.Object3D, number?][][] = [
  [['flip', () => Q.flipSign('PCOS', 'PMOS'), 0.42], ['ov', () => Q.ovary3()], ['ovc', () => Q.ovary3(true)], ['hor', () => Q.hormone3()], ['met', () => Q.metab3()], ['usg', () => Q.usg3(), 0.7], ['tub', () => Q.bloodTube3()], ['bp', () => Q.bp3(), 0.9], ['glu', () => Q.gluco3(), 0.85], ['prg', () => Q.pregTest3()], ['yr', () => Q.yearCard([0, 2, 5, 7, 10]), 0.52], ['scl', () => Q.scale3()]],
  [['sho', () => Q.shoes3(), 0.9], ['mir', () => Q.mirror3(), 0.8], ['stp', () => Q.stop3(), 0.8], ['shd', () => Q.shield3()], ['sht', () => Q.shout3('AARGH!'), 0.7], ['pil', () => Q.pillow3(), 0.9], ['hap', () => Q.emo3('happy')], ['sad', () => Q.emo3('sad')], ['ang', () => Q.emo3('angry')], ['fea', () => Q.emo3('fear')], ['clo', () => Q.cloth3()], ['mlk', () => Q.milk3()]],
  [['ey1', () => Q.eyes3('biasa'), 0.8], ['ey2', () => Q.photo3(Q.eyes3('putih')), 0.62], ['ey3', () => Q.eyes3('juling'), 0.8], ['edr', () => Q.eyeDrop3()], ['len', () => Q.lens3()], ['sun', () => Q.sun3(true), 0.9], ['tbl', () => Q.tablet3(), 0.9], ['vd', () => Q.viewCard('dekat'), 0.6], ['vj', () => Q.viewCard('jauh', 13), 0.6], ['pg', () => Q.page3('36 + 5'), 0.75], ['flm', () => Q.flame3()], ['drp', () => Q.drop3()]],
  [['tv', () => Q.tv3(), 0.42], ['dsk', () => Q.desk3(), 0.55], ['tab', () => Q.table3(), 0.28], ['bed', () => Q.bedFront(), 0.25], ['tree', () => Q.leafTree(), 0.22], ['swd', () => Q.swaddle3(), 0.42]],
];
/** Halaman watak dan pose di dalam set sebenar. */
const A: {set: any; cam: any; actors: Actor[]; extra?: () => THREE.Object3D}[] = [
  {set: 'kelas', cam: {x: 0, y: 6.0, h: 12.6, pitch: 4}, actors: [{preset: CAST.alyaSek, x: -1.9, pose: 'raise', mood: 'happy'}, {preset: CAST.alyaSekKaca, x: 1.9, pose: 'rubEyes', mood: 'tired'}]},
  {set: 'matauji', cam: {x: 0, y: 6.0, h: 12.6, pitch: 4}, actors: [{preset: CAST.alya, x: -1.6, pose: 'coverEye', mood: 'neutral', hold: {R: still(once('occ', () => Q.occluder3()), [0, 0, 0], 1, [Math.PI, 0, 0])}} as Actor, {preset: CAST.ibuAlya, x: 1.9, pose: 'give', mood: 'worried'}]},
  {set: 'bilikMalam', cam: {x: 0, y: 6.6, h: 13.2, pitch: 4}, actors: [{preset: CAST.harithRumah, x: -1.9, pose: 'give', mood: 'smile'}, {preset: CAST.intan, x: 1.7, pose: 'punch', mood: 'angry'}]},
  {set: 'studioPink', cam: {x: 0, y: 7.0, h: 13.6, pitch: 4}, actors: [{preset: CAST.ibuBayi, x: -1.7, pose: 'cradle', mood: 'happy'}, {preset: CAST.bapaBayi, x: 1.7, pose: 'cradle', mood: 'smile'}]},
  {set: 'studioTeal', cam: {x: 0, y: 7.0, h: 13.6, pitch: 4}, actors: [{preset: CAST.alya, x: -1.7, pose: 'coverEye', mood: 'happy', hold: {R: still(once('occ2', () => Q.occluder3()), [0, 0, 0], 1, [Math.PI, 0, 0])}}, {preset: CAST.bayi, x: 1.7, pose: 'down', mood: 'smile'}]},
];
export const PROP_SHEETS = P.length + A.length;
export const PropSheet: React.FC = () => {
  const f = useCurrentFrame();
  if (f >= P.length) {
    const q = A[Math.min(A.length - 1, f - P.length)];
    return <Stage3D set={q.set} actors={q.actors} cam={q.cam} extra={q.extra} />;
  }
  const L = P[f];
  return (
    <Stage3D
      set="studio"
      actors={[]}
      cam={{x: 0, y: 6, h: 14, pitch: 4}}
      extra={() => G(...L.map(([k, mk, s = 1], i) => {
        const floor = f === 3;
        return still(once(`ps|${k}`, mk), [((i % 3) - 1) * 2.55, 11.2 - Math.floor(i / 3) * 3.2 - (floor ? 1.2 : 0), 0], s, [0, -0.12, 0]);
      }))}
    />
  );
};
