import React from 'react';
import { Composition } from 'remotion';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrains } from '@remotion/google-fonts/JetBrainsMono';
import { SignalAd } from './SignalAd';
import { FPS, WIDTH, HEIGHT, TOTAL_DURATION } from './utils/timing';

loadInter('normal', { weights: ['400', '500', '600', '700', '800', '900'], subsets: ['latin'] });
loadJetBrains('normal', { weights: ['400'], subsets: ['latin'] });

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SignalAd"
        component={SignalAd}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
