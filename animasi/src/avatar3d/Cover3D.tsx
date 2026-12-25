// Kulit video (1080×1920) dengan watak 3D: tajuk di atas, watak dari pinggang ke atas di bawah.
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {Pill} from '../components/common';
import {C, FONT} from '../theme';
import {Stage3D, StageProps} from './Stage3D';

/** Saiz fon tajuk supaya muat 1000 px. */
const fit = (s: string, max: number) => Math.min(max, Math.floor(1000 / (s.length * 0.7)));

export type CoverText = {kicker: string; headline: string[]; highlight: string; sub: string};
export const Cover3D: React.FC<{t: CoverText; stage: Omit<StageProps, 'cam'> & Partial<Pick<StageProps, 'cam'>>; /** x piksel tengah label nama di bawah Dr. Azren */ tagX?: number; tag?: string}> = ({t, stage, tagX = 540, tag = 'Dr. Azren'}) => {
  const T: React.CSSProperties = {fontFamily: FONT, fontWeight: 800, textAlign: 'center', width: 1080, position: 'absolute', left: 0, lineHeight: 1, textShadow: '0 8px 0 rgba(18,11,51,.55)'};
  const row = (top: number, el: React.ReactNode) => <div style={{position: 'absolute', top, width: 1080, display: 'flex', justifyContent: 'center'}}>{el}</div>;
  let y = 325;
  return (
    <AbsoluteFill style={{background: C.night[1]}}>
      <Stage3D set="studio" cam={{x: 0, y: 9.45, h: 13.4, pitch: 1}} {...stage} />
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,11,62,.72) 0%, rgba(20,11,62,.42) 38%, rgba(20,11,62,0) 50%, rgba(20,11,62,0) 74%, rgba(20,11,62,.62) 100%)'}} />
      <div style={{...T, top: 240, fontSize: 56, color: C.violet[4]}}>{t.kicker}</div>
      {t.headline.map((h, i) => {
        const fs = fit(h, 176);
        const el = <div key={h} style={{...T, top: y, fontSize: fs, color: i === t.headline.length - 1 ? C.yellow : '#fff'}}>{h}</div>;
        y += fs + 14;
        return el;
      })}
      {row(y + 22, <Pill text={t.highlight} bg={C.labelPink} size={48} />)}
      {row(y + 136, <Pill text={t.sub} bg={C.yellow} color={C.navy} size={36} />)}
      <div style={{position: 'absolute', top: 1630, left: tagX - 300, width: 600, display: 'flex', justifyContent: 'center'}}><Pill text={tag} bg={C.navy} size={44} /></div>
    </AbsoluteFill>
  );
};
