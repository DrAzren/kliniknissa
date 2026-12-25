import React from 'react';
import {Idea1, Idea2, Idea3} from './avatar3d/Ideas25';
import {Composition, Still, CalculateMetadataFunction} from 'remotion';
import {Video, CoverStill, VideoProps, COVER_INTRO, TAIL} from './Video';
import {AvatarSheet} from './AvatarSheet';
import {TOPICS} from './topics';
import {FPS, H, W} from './theme';
import {Cast3D, Demo3D, DEMO_FRAMES} from './avatar3d/Demo';
import {Gallery3D, GALLERY} from './avatar3d/Gallery';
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
    <Composition id="Demo3D" component={Demo3D} width={W} height={H} fps={FPS} durationInFrames={DEMO_FRAMES} />
    <Composition id="Gallery3D" component={Gallery3D} width={W} height={H} fps={FPS} durationInFrames={GALLERY} />
    <Still id="Cast3D" component={Cast3D} width={1920} height={1080} />
    <Still id="Idea1" component={Idea1} width={W} height={H} />
    <Still id="Idea2" component={Idea2} width={W} height={H} />
    <Still id="Idea3" component={Idea3} width={W} height={H} />
    <Still id="AvatarSheet" component={AvatarSheet} width={1080} height={1920} defaultProps={{avatar: 'dr-azren'}} />
  </>
);
