import React from 'react';
import { Composition, Folder } from 'remotion';
import SignalAd from './SignalAd';
import { Beat1_Flood } from './beats/Beat1_Flood';
import { Beat2_Scan } from './beats/Beat2_Scan';
import { Beat3_Reveal } from './beats/Beat3_Reveal';
import { Beat4_CTA } from './beats/Beat4_CTA';
import { FPS, WIDTH, HEIGHT, TOTAL_DURATION, BEATS } from './utils/timing';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrains } from '@remotion/google-fonts/JetBrainsMono';

// Load fonts with required weights
loadInter('normal', { weights: ['400', '500', '600', '700', '800'], subsets: ['latin'] });
loadJetBrains('normal', { weights: ['400'], subsets: ['latin'] });

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Full 30-second ad */}
      <Composition
        id="SignalAd"
        component={SignalAd}
        durationInFrames={TOTAL_DURATION}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />

      {/* Individual beats for preview */}
      <Folder name="Beats">
        <Composition
          id="Beat1_Flood"
          component={Beat1_Flood}
          durationInFrames={BEATS.flood.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Beat2_Scan"
          component={Beat2_Scan}
          durationInFrames={BEATS.scan.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Beat3_Reveal"
          component={Beat3_Reveal}
          durationInFrames={BEATS.reveal.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
        <Composition
          id="Beat4_CTA"
          component={Beat4_CTA}
          durationInFrames={BEATS.cta.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
      </Folder>
    </>
  );
};
