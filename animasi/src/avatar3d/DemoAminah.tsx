// Pratonton avatar Dr. Aminah: guna semula suara lama Dr. Aminah (video denggi 5 Nov, 0 kredit). Bukan video untuk disiarkan.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Captions} from '../components/Caption';
import {clamp} from '../components/common';
import {phrases, ScriptFile, wordTime, WordsFile} from '../lib/timeline';
import {C, FPS} from '../theme';
import {Cover as CoverMarah} from '../topics/kerap-marah/Cover';
import {Cover as CoverPmos} from '../topics/pmos/Cover';
import {Cover as CoverRabun} from '../topics/rabun-jauh/Cover';
import {CAST} from './cast';
import {Tag, TopShade} from './Demo';
import words from './dev/pratonton-aminah.json';
import {G, once, show} from './kit3d';
import {bucket3, clock3, setClock, thermo3} from './props3';
import {Stage3D} from './Stage3D';
import {text3} from './text3';

const wf = words as WordsFile;
const script: ScriptFile = {
  id: 'pratonton-aminah', title: 'Pratonton', scenes: [], numberWords: [], corrections: {},
  keywords: ['kritikal', 'klinik', 'hospital', 'sepuluh', 'minit', 'air', 'bertakung', 'longkang', 'penghalau', 'nyamuk'],
  cover: {kicker: '', headline: [], highlight: '', sub: '', tags: []},
};
type P = {start: number; at: (p: string) => number};

const Awas: React.FC<P> = ({start, at}) => (
  <Stage3D
    set="studioRed"
    push={1.06}
    dur={134}
    voice={{wf, start}}
    cam={{x: 0, y: 7.45, h: 11.6, pitch: 2}}
    actors={[{preset: CAST.aminah, talk: true, yaw: [[0, 0], [at('Bila'), -8], [at('itulah'), 5]], mood: [[0, 'shock'], [at('Bila'), 'worried'], [at('itulah'), 'serious']], pose: [[0, 'stop'], [at('Bila'), 'explain2'], [at('itulah'), 'point']]}]}
    extra={(f) => G(show(once('demo-termo', thermo3), f, at('demam'), [-2.35, 6.7, 0.4], 1.1, {out: at('itulah')}))}
  />
);
const Klinik: React.FC<P> = ({start, at}) => (
  <Stage3D
    set="klinik"
    push={1.05}
    dur={201}
    voice={{wf, start}}
    cam={{x: 0.1, y: 6.9, h: 12.6, yaw: -3, pitch: 3}}
    actors={[
      {preset: CAST.intan, x: -2.35, z: -0.4, yaw: 30, seed: 2, mood: [[0, 'worried'], [at('berdarah'), 'shock'], [at('atau terlalu'), 'worried']], pose: [[0, 'childShoulder'], [at('berdarah'), 'heart']]},
      {preset: CAST.harith, x: -0.4, z: 0.85, yaw: 14, seed: 5, mood: [[0, 'sad'], [at('sakit'), 'pain'], [at('atau terlalu'), 'tired']], pose: [[0, 'down'], [at('sakit'), 'belly'], [at('atau terlalu'), 'head']]},
      {preset: CAST.aminah, x: 1.95, z: -0.1, yaw: -28, talk: true, mood: [[0, 'serious'], [at('muntah'), 'worried'], [at('atau terlalu'), 'neutral']], pose: [[0, 'explain'], [at('sakit'), 'explain2'], [at('berdarah'), 'heart'], [at('atau terlalu'), 'explain2']], flip: true},
    ]}
  />
);
const Minit: React.FC<P> = ({start, at}) => (
  <Stage3D
    set="studioTeal"
    push={1.05}
    dur={68}
    voice={{wf, start}}
    cam={{x: 0, y: 7.5, h: 11.6, pitch: 2}}
    actors={[{preset: CAST.aminah, x: -1.35, yaw: 10, talk: true, mood: 'happy', pose: [[0, 'explain2'], [at('sepuluh'), 'present']]}]}
    extra={(f) => {
      const c = once('demo-jam', () => clock3());
      setClock(c, 2 + f / 60);
      return G(show(c, f, at('sepuluh'), [1.95, 8.0, 0.2], 1.3), show(once('demo-10', () => text3('10 MINIT', 0.8, '#F6C945', {depth: 0.16, bevel: 0.03, maxW: 2.55})), f, at('minit'), [1.95, 6.2, 0.5]));
    }}
  />
);
const Luar: React.FC<P> = ({start, at}) => (
  <Stage3D
    set="jalanSiang"
    push={1.05}
    dur={154}
    voice={{wf, start}}
    cam={{x: 0, y: 6.3, h: 13, yaw: 3, pitch: 3}}
    actors={[{preset: CAST.aminah, x: 0.9, yaw: [[0, -12], [at('dan bersihkan'), 4]], talk: true, mood: [[0, 'serious'], [at('tutup'), 'smile']], pose: [[0, 'explain2'], [at('tutup'), 'explain'], [at('dan bersihkan'), 'point']]}]}
    extra={(f) => G(show(once('demo-baldi', bucket3), f, at('air'), [-1.75, 1.05, 1.2], 1.5, {bob: 0}))}
  />
);
const Tutup: React.FC<P> = ({start, at}) => (
  <Stage3D
    set="studio"
    push={1.05}
    dur={105}
    voice={{wf, start}}
    cam={{x: 0, y: 7.6, h: 11, pitch: 2}}
    actors={[{preset: CAST.aminah, talk: true, mood: [[0, 'smile'], [at('dan pakai'), 'happy']], pose: [[0, 'thumbs'], [at('dan pakai'), 'heart'], [at('panjang'), 'wave']]}]}
  />
);

const SEGS: {from: number; to: number; C: React.FC<P>}[] = [
  {from: 0, to: 4.47, C: Awas},
  {from: 4.47, to: 11.18, C: Klinik},
  {from: 11.18, to: 13.44, C: Minit},
  {from: 13.44, to: 18.57, C: Luar},
  {from: 18.57, to: 22.05, C: Tutup},
];
const frames = SEGS.map((s) => Math.round((s.to - s.from) * FPS));
export const DEMO_AMINAH_FRAMES = frames.reduce((a, b) => a + b, 0);

export const DemoAminah: React.FC = () => {
  const ph = phrases(script, wf);
  const total = DEMO_AMINAH_FRAMES;
  let at0 = 0;
  return (
    <AbsoluteFill style={{background: C.night[0]}}>
      {SEGS.map((s, i) => {
        const from = at0;
        at0 += frames[i];
        const at = (p: string) => Math.max(0, Math.round((wordTime(wf, p, s.from - 0.05, s.from) - s.from) * FPS));
        return (
          <Sequence key={i} from={from} durationInFrames={frames[i]}>
            <s.C start={s.from} at={at} />
            <TopShade />
            <Captions phrases={ph.filter((x) => x.start >= s.from - 0.05 && x.start < s.to)} offset={-s.from} />
          </Sequence>
        );
      })}
      <Audio src={staticFile('pratonton/dr-aminah.mp3')} />
      <Audio src={staticFile('topics/jenis-nyamuk/music.mp3')} volume={(f) => 0.09 * interpolate(f, [0, 15, total - 25, total], [0, 1, 1, 0], clamp)} />
      <Tag text="Pratonton: suara lama" />
    </AbsoluteFill>
  );
};

/** Konsep kulit: satu bingkai = satu kulit. */
const KULIT = [CoverPmos, CoverMarah, CoverRabun];
export const KONSEP_N = KULIT.length;
export const Konsep3D: React.FC = () => {
  const K = KULIT[Math.min(KONSEP_N - 1, useCurrentFrame())];
  return <K />;
};
