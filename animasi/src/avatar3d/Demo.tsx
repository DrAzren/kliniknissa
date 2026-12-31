// Pratonton gaya 3D: guna semula suara topik jangkitan-kencing (0 kredit). Bukan video untuk disiarkan.
import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {Captions} from '../components/Caption';
import {clamp} from '../components/common';
import {phrases, wordTime} from '../lib/timeline';
import {C, FONT, FPS} from '../theme';
import {TOPICS} from '../topics';
import {CAST} from './cast';
import {Stage3D} from './Stage3D';

const T = 'jangkitan-kencing';
type Seg = {from: number; to: number; C: React.FC<{start: number; at: (p: string) => number}>};

const Hook: Seg['C'] = ({start, at}) => (
  <Stage3D
    set="studio"
    push={1.07}
    dur={165}
    voice={{wf: TOPICS[T].words, start}}
    cam={{x: 0, y: 7.45, h: 11.8, pitch: 2}}
    actors={[{preset: CAST.azren, talk: true, yaw: [[0, -10], [at('dan asyik'), 6]], mood: [[0, 'worried'], [at('dan asyik'), 'curious'], [at('Mungkin'), 'neutral']], pose: [[0, 'belly'], [at('dan asyik'), 'chin'], [at('Mungkin'), 'point']]}]}
  />
);
const Story: Seg['C'] = ({start, at}) => (
  <Stage3D
    set="klinik"
    push={1.05}
    dur={190}
    cam={{x: 0.2, y: 6.6, h: 12.4, yaw: 5, pitch: 3}}
    actors={[{preset: CAST.suraya, yaw: [[0, 12], [at('Dia asyik'), -14]], mood: [[0, 'pain'], [at('Dia asyik'), 'worried'], [at('dan air'), 'tired']], pose: [[0, 'belly'], [at('Dia asyik'), 'head'], [at('dan air'), 'clasp']]}]}
  />
);
const Clinic: Seg['C'] = ({start, at}) => (
  <Stage3D
    set="klinik"
    push={1.06}
    dur={165}
    voice={{wf: TOPICS[T].words, start}}
    cam={{x: 0, y: 7.25, h: 12.8, yaw: -4, pitch: 3}}
    actors={[
      {preset: CAST.suraya, x: -1.75, z: 0.2, yaw: 34, seed: 2, mood: [[0, 'worried'], [at('Suraya ada'), 'shock'], [at('pundi'), 'worried']], pose: [[0, 'clasp'], [at('Suraya ada'), 'heart']]},
      {preset: CAST.azren, x: 1.75, z: -0.1, yaw: -30, talk: true, mood: [[0, 'curious'], [at('dan sahkan'), 'neutral']], pose: [[0, 'explain2'], [at('Suraya ada'), 'explain']], flip: true},
    ]}
  />
);
const Outro: Seg['C'] = ({start, at}) => (
  <Stage3D
    set="studio"
    push={1.05}
    dur={135}
    voice={{wf: TOPICS[T].words, start}}
    cam={{x: 0, y: 7.65, h: 11, pitch: 2}}
    actors={[{preset: CAST.azren, talk: true, mood: [[0, 'neutral'], [at('Saya'), 'happy']], pose: [[0, 'stop'], [at('jangan tunggu'), 'thumbs'], [at('Saya'), 'wave']]}]}
  />
);

const SEGS: Seg[] = [
  {from: 0, to: 5.5, C: Hook},
  {from: 14.68, to: 21.05, C: Story},
  {from: 21.05, to: 26.55, C: Clinic},
  {from: 81.62, to: 86.1, C: Outro},
];
const frames = SEGS.map((s) => Math.round((s.to - s.from) * FPS));
export const DEMO_FRAMES = frames.reduce((a, b) => a + b, 0);

export const Demo3D: React.FC = () => {
  const wf = TOPICS[T].words;
  const ph = phrases(TOPICS[T].script, wf);
  const total = DEMO_FRAMES;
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
            <Audio src={staticFile(`topics/${T}/voice.mp3`)} trimBefore={Math.round(s.from * FPS)} trimAfter={Math.round(s.to * FPS)} />
          </Sequence>
        );
      })}
      <Audio src={staticFile(`topics/${T}/music.mp3`)} volume={(f) => 0.09 * interpolate(f, [0, 15, total - 25, total], [0, 1, 1, 0], clamp)} />
      <Tag />
    </AbsoluteFill>
  );
};

/** Bayang lembut di atas supaya kapsyen mudah dibaca di atas set 3D yang cerah. */
export const TopShade: React.FC<{h?: number; a?: number}> = ({h = 760, a = 0.8}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: h, background: `linear-gradient(180deg, rgba(25,16,70,${a}) 0%, rgba(25,16,70,${a * 0.75}) 45%, rgba(25,16,70,0) 100%)`}} />
);

export const Tag: React.FC<{text?: string}> = ({text = 'Pratonton gaya 3D'}) => {
  const f = useCurrentFrame();
  return (
    <div style={{position: 'absolute', right: 40, bottom: 60, padding: '12px 26px', borderRadius: 30, background: 'rgba(30,26,74,.72)', fontFamily: FONT, fontWeight: 800, fontSize: 30, color: '#fff', opacity: interpolate(f, [0, 10], [0, 1], clamp)}}>{text}</div>
  );
};

/** Helaian barisan watak. */
export const Cast3D: React.FC = () => (
  <AbsoluteFill style={{background: C.night[2]}}>
    <Stage3D
      set="studio"
      width={1920}
      height={1080}
      cam={{x: 0, y: 5.05, h: 12.6, pitch: 4}}
      actors={[
        {preset: CAST.nenek, x: -9.1, z: -0.3, yaw: 14, mood: 'smile', pose: 'clasp'},
        {preset: CAST.atok, x: -6.25, z: 0, yaw: 10, mood: 'happy', pose: 'hips'},
        {preset: CAST.suraya, x: -3.05, z: 0.2, yaw: 6, mood: 'happy', pose: 'heart'},
        {preset: CAST.azren, x: 0, z: 0.8, mood: 'happy', pose: 'point'},
        {preset: CAST.ayah, x: 3.15, z: 0.2, yaw: -6, mood: 'smile', pose: 'thumbs'},
        {preset: CAST.budak, x: 6.2, z: 0.4, yaw: -8, mood: 'joy', pose: 'cheer'},
        {preset: CAST.adik, x: 9.0, z: 0.3, yaw: -14, mood: 'happy', pose: 'wave'},
      ]}
    />
  </AbsoluteFill>
);
