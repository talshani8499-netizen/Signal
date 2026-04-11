import React from 'react';
import { Composition, Folder } from 'remotion';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';
import { loadFont as loadJetBrains } from '@remotion/google-fonts/JetBrainsMono';
import { Beat1Hook } from './beats/Beat1-Hook';
import { FPS, WIDTH, HEIGHT, BEATS } from './utils/timing';

loadInter('normal', {
  weights: ['400', '500', '600', '700', '800', '900'],
  subsets: ['latin'],
});
loadJetBrains('normal', { weights: ['400'], subsets: ['latin'] });

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Scenes">
        <Composition
          id="Beat1-Hook"
          component={Beat1Hook}
          durationInFrames={BEATS.hook.duration}
          fps={FPS}
          width={WIDTH}
          height={HEIGHT}
        />
      </Folder>
    </>
  );
};
