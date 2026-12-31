import React from 'react';
import {Composition, Still, CalculateMetadataFunction} from 'remotion';
import {Video, CoverStill, VideoProps, COVER_INTRO, TAIL} from './Video';
import {AvatarSheet} from './AvatarSheet';
import {TOPICS} from './topics';
import {FPS, H, W} from './theme';
import {Cast3D, Demo3D, DEMO_FRAMES} from './avatar3d/Demo';
import {DEMO_AMINAH_FRAMES, DemoAminah, Konsep3D, KONSEP_N} from './avatar3d/DemoAminah';
import {PROP_SHEETS, PropSheet} from './avatar3d/dev/PropSheet';
import './fonts';

const calc: CalculateMetadataFunction<VideoProps> = ({props}) => {
  const T = TOPICS[props.topic];
  if (!T) throw new Error(`Topik "${props.topic}" tidak didaftarkan dalam src/topics/index.ts`);
  // tempoh = suara + 0.5 s (0.5 s cover di depan, atau 0.5 s ekor)
  const secs = T.words.duration + (props.coverIntro ? COVER_INTRO : TAIL);
  return {durationInFrames: Math.ceil(secs * FPS)};
};

export const Root: React.FC = () => (
  <>
    <Composition id="Video" component={Video} width={W} height={H} fps={FPS} durationInFrames={300}
      defaultProps={{topic: 'dunia-tanpa-kesihatan-mental', avatar: 'dr-azren', coverIntro: false, silent: false} as VideoProps}
      calculateMetadata={calc} />
    <Still id="Cover" component={CoverStill} width={W} height={H} defaultProps={{topic: 'dunia-tanpa-kesihatan-mental', avatar: 'dr-azren'}} />
    <Composition id="PropSheet" component={PropSheet} width={W} height={H} fps={FPS} durationInFrames={PROP_SHEETS} />
    <Composition id="Demo3D" component={Demo3D} width={W} height={H} fps={FPS} durationInFrames={DEMO_FRAMES} />
    <Composition id="DemoAminah" component={DemoAminah} width={W} height={H} fps={FPS} durationInFrames={DEMO_AMINAH_FRAMES} />
    <Composition id="Konsep3D" component={Konsep3D} width={W} height={H} fps={FPS} durationInFrames={KONSEP_N} />
    <Still id="Cast3D" component={Cast3D} width={1920} height={1080} />
    <Still id="AvatarSheet" component={AvatarSheet} width={1080} height={1920} defaultProps={{avatar: 'dr-azren'}} />
  </>
);
