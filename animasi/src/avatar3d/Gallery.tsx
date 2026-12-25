// Helaian semakan (bukan untuk disiarkan): bingkai 0–9 = set, 10+ = prop, untuk melihat semua sekali gus.
import React from 'react';
import {useCurrentFrame} from 'remotion';
import * as THREE from 'three';
import {CAST} from './cast';
import {G, once, plaque, still, P3} from './kit3d';
import {runLegs, runPose} from './poses';
import * as K from './props3';
import {backpack, banSign, cigarette, qmark} from './props';
import {Stage3D, StageProps} from './Stage3D';
import {text3} from './text3';
import {SetName, stoveCounter} from './world';

const sets: [SetName, Partial<StageProps>][] = [
  ['ruangMalam', {actors: [{preset: CAST.zaki, x: -1.0, z: -0.95, mood: 'worried', pose: 'cough', legs: {R: {hip: 1.5, knee: 1.5, out: 0.1, foot: 0}, L: {hip: 1.5, knee: 1.5, out: 0.1, foot: 0}}, noShadow: true}, {preset: CAST.anakZaki, x: 1.9, z: 1.0, yaw: -28, mood: 'worried'}]}],
  ['ruangSiang', {actors: [{preset: CAST.ibuDamia, x: -1.2, mood: 'happy'}, {preset: CAST.damia, x: 1.2, z: 0.6}]}],
  ['padang', {actors: [{preset: CAST.zaki, x: -1.3, yaw: 40, mood: 'joy', pose: runPose(0.9), legs: runLegs(0.9)}, {preset: CAST.anakZaki, x: 1.5, z: 0.8, yaw: 40, mood: 'joy', pose: runPose(2.6), legs: runLegs(2.6)}]}],
  ['jalanSiang', {actors: [{preset: CAST.rokiah, x: -1.2, mood: 'happy', pose: 'wave'}, {preset: CAST.aida, x: 1.5, mood: 'smile'}]}],
  ['jalanSenja', {actors: [{preset: CAST.rokiah, x: 0.4, mood: 'worried', pose: 'chin'}]}],
  ['dapur', {actors: [{preset: CAST.rokiah, x: -1.7, z: -0.7, mood: 'smile', pose: 'clasp'}, {preset: CAST.aida, x: 1.7, z: -0.7, mood: 'happy', pose: 'explain'}], extra: () => G(still(once('gc', () => stoveCounter()), [0, 0, 1.7]), still(once('gp', () => K.pot3()), [0, 4.45, 1.7]))}],
  ['bilik', {actors: [{preset: CAST.damia, x: 0.6, z: 0.6, mood: 'sad', pose: 'belly'}], cam: {x: 0, y: 5.6, h: 11}}],
  ['pagar', {actors: [{preset: CAST.ibuDamia, x: -1.4, mood: 'smile', pose: 'wave'}, {preset: CAST.damia, x: 1.2, z: 0.6, mood: 'happy', carry: [once('bp', () => backpack())]}]}],
  ['studioTeal', {actors: [{preset: CAST.azren, x: 0, mood: 'smile', pose: 'present'}]}],
  ['studioRed', {actors: [{preset: CAST.rokiah, x: -1.2, mood: 'worried', pose: 'head'}], extra: () => still(once('amb', () => K.ambulance3()), [1.6, 0, 1.2], 0.95, [0, -0.4, 0])}],
];
// pose khas cerita + prop dalam tangan
const cigHand = () => G(still(once('cigH', () => cigarette()), [0.12, -0.82, 0.2], 0.3, [0.2, 0, -0.5]));
const glassHand = () => G(still(once('glH', () => K.glass3()), [0.02, -0.55, 0.42], 0.62, [Math.PI, 0, 0.35]));
const vapeHand = () => G(still(once('vpH', () => K.vape3()), [0.02, -0.7, 0.3], 0.55, [Math.PI, 0, 0.5]));
const poseShots: Partial<StageProps>[] = [
  {actors: ([[-0.75, 0.32], [-0.45, 0.45], [-0.36, 0.5]] as const).map(([y, z], i) => ({preset: CAST.cikgu, x: (i - 1) * 2.6, pose: 'read' as const, yaw: -14, hold: {L: still(once(`clT${i}`, () => K.clipboard3()), [0, y, z], 0.62, [Math.PI * 0.62, Math.PI, 0])}})), cam: {x: 0, y: 5.6, h: 8.2, pitch: 0}},
  {actors: ([[-0.75, 0.32], [-0.45, 0.45], [-0.36, 0.5]] as const).map(([y, z], i) => ({preset: CAST.cikgu, x: (i - 1) * 2.6, pose: 'read' as const, yaw: 75, hold: {L: still(once(`clT${i}`, () => K.clipboard3()), [0, y, z], 0.62, [Math.PI * 0.62, Math.PI, 0])}})), cam: {x: 0, y: 5.6, h: 8.2, pitch: 0}},
  {actors: [{preset: CAST.zaki, x: -2.4, pose: 'azam', mood: 'serious', wear: [still(once('cigM', () => cigarette()), [0.34, -0.86, 1.45], 0.3, [0, -0.7, -0.1])]}, {preset: CAST.zaki, x: 0.1, pose: 'sip', mood: 'smile', hold: {R: vapeHand()}}, {preset: CAST.kawan, x: 2.6, pose: 'offer', mood: 'happy', hold: {R: glassHand(), L: cigHand()}}]},
  {actors: [{preset: CAST.aida, x: -2.55, z: 0.1, pose: 'sideHug', mood: 'joy'}, {preset: CAST.rokiah, x: -0.35, mood: 'calm', pose: 'clasp', head: [0, -0.05, 0.14]}, {preset: CAST.abang, x: 2.6, pose: 'shrug', mood: 'worried'}]},
  {actors: [{preset: CAST.ibuDamia, x: -1.4, pose: 'childShoulder', mood: 'worried'}, {preset: CAST.damia, x: 0.35, z: 0.75, yaw: -62, pose: 'hugFront', mood: 'cry'}, {preset: CAST.cikgu, x: 2.7, pose: 'read', mood: 'smile', hold: {L: still(once('clH', () => K.clipboard3()), [0, -0.75, 0.32], 0.62, [Math.PI * 0.62, Math.PI, 0])}}]},
  {actors: [{preset: CAST.damiaRumah, x: -2.6, z: 0.8, pose: 'showPalm', mood: 'joy'}, {preset: CAST.murid, x: -0.6, z: 0.8, pose: 'cheer', mood: 'joy'}, {preset: CAST.muridP, x: 1.2, z: 0.8, pose: 'wave', mood: 'happy'}, {preset: CAST.cucu, x: 3.0, z: 0.8, pose: 'shrug', mood: 'curious'}], cam: {x: 0.2, y: 4.6, h: 13.4, pitch: 3}},
  {actors: [{preset: CAST.atok2, x: -2.4}, {preset: CAST.nenek2, x: 0, mood: 'smile'}, {preset: CAST.nenek3, x: 2.3, mood: 'happy'}]},
];
const sheets: [string, (() => THREE.Object3D)][][] = [
  [['cek', () => K.check3()], ['pangkah', () => K.cross3()], ['gilir', () => K.cycle3()], ['naik', () => K.arrowUp3()], ['jam', () => K.setClock(K.clock3(), 10.2)], ['jam loceng', () => K.setClock(K.clock3('#E4629F', true), 6.5)], ['jam pasir', () => K.hourglass3()], ['hari 3', () => K.dayCard('3')], ['bulan', () => K.monthCard()], ['kapsul', () => K.capsule3()], ['B12', () => K.bottle3()], ['tiroid', () => K.thyroid3()], ['paru-paru', () => K.lungs3()], ['jantung', () => K.crackHeart()], ['otak', () => K.brain3()]],
  [['termometer', () => K.thermo3()], ['senarai', () => K.clipboard3()], ['vape', () => K.vape3()], ['patah', () => K.cigBroken()], ['tampalan', () => K.patch3()], ['gula getah', () => K.gum3()], ['kaunseling', () => K.chat3()], ['kopi', () => K.coffee3()], ['stres', () => K.cloud3()], ['murung', () => K.cloud3('#7D8BB8', false, true)], ['bateri', () => { const b = K.battery3(); b.userData.set(0.6); return b; }], ['bendera', () => K.flag3()], ['angin', () => K.wind3()], ['air', () => K.glass3()], ['bola', () => K.ball3()]],
  [['rumah', () => K.house3()], ['sekolah', () => K.school3()], ['pin', () => K.pin3()], ['kunci', () => K.keys3()], ['periuk', () => K.pot3()], ['hangus', () => K.pot3(true)], ['senduk', () => K.ladle3()], ['pinggan', () => K.plate3()], ['katil', () => K.bedMoon()], ['bulan', () => K.moon3()], ['beg', () => K.shopBag()], ['bagasi', () => K.luggage3()], ['uniform', () => K.uniform3()], ['buku', () => K.book3()], ['tandas', () => K.toilet3()]],
  [['buli', () => K.bully3()], ['baldi', () => K.bucket3()], ['tisu', () => K.tissue3()], ['larangan', () => banSign()], ['soal', () => qmark()], ['hati', () => K.heart()], ['bintang', () => K.star3()], ['rokok', () => K.cigarette()]],
];
const tall: Record<string, number> = {rumah: 0.72, buli: 0.85, naik: 0.8, senduk: 0.7, bagasi: 0.42, bendera: 0.5, beg: 0.75, bateri: 0.6, senarai: 0.65, periuk: 0.7, hangus: 0.7, larangan: 0.7, soal: 0.7, rokok: 0.6, 'jam loceng': 0.8, 'jam pasir': 0.8, vape: 0.8, angin: 0.8, jantung: 0.95, 'tisu': 0.8, pin: 0.75, termometer: 0.75, bulan: 0.7, 'hari 3': 0.8, otak: 0.8, 'paru-paru': 0.8, tiroid: 0.75, kunci: 0.65, buku: 0.75, sekolah: 0.75, uniform: 0.8, pinggan: 0.75, kopi: 0.8, baldi: 0.8, kapsul: 0.95, B12: 0.8, katil: 0.75};
const low: Record<string, number> = {bendera: -0.5, bagasi: -0.7, senduk: -0.4, beg: 0.75};
export const GALLERY = sets.length + sheets.length + 1 + poseShots.length;
export const Gallery3D: React.FC = () => {
  const f = useCurrentFrame();
  if (f < sets.length) {
    const [set, p] = sets[f];
    return <Stage3D set={set} actors={[]} cam={{x: 0, y: 7.0, h: 13, pitch: 3}} {...p} />;
  }
  const i = f - sets.length;
  if (i > sheets.length) return <Stage3D set="studio" cam={{x: 0, y: 6.2, h: 14.4, pitch: 2}} actors={[]} {...poseShots[i - sheets.length - 1]} />;
  if (i >= sheets.length) {
    return <Stage3D set="studio" cam={{x: 0, y: 7, h: 13}} actors={[]} extra={() => G(still(text3('ABCDEFGHIJKLM\nNOPQRSTUVWXYZ\nabcdefghijklmn\nopqrstuvwxyz\nB12 34567890\n%?!.,/-+–½', 1.0, '#F6C945', {flat: true, depth: 0.03, maxW: 7}), [0, 10.2, 1.5]), still(once('s1x', () => K.say3('Ayah, kenapa ayah\nselalu batuk?')), [0, 5.6, 0]), still(once('s2', () => K.say3('Dah makan?', {tail: 'right', bg: '#F6C945'})), [0.8, 3.6, 0]), still(once('s3', () => K.signpost3()), [-1.8, 0, 0], 0.6), still(once('s4', () => K.ambulance3()), [1.2, 0, 0], 0.8, [0, -0.5, 0]))} />;
  }
  const s = sheets[i];
  return (
    <Stage3D
      set="studio"
      cam={{x: 0, y: 7, h: 13, pitch: 2}}
      actors={[]}
      extra={() => G(...s.map(([n, mk], k) => {
        const at: P3 = [((k % 3) - 1) * 2.35, 12.0 - Math.floor(k / 3) * 2.45, 0];
        return still(plaque(`g${i}`, mk, n, {s: tall[n] ?? 1, at: [0, 0.28 + (low[n] ?? 0), 0.5]}), at);
      }))}
    />
  );
};
