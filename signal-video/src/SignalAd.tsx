import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from 'remotion';
import { Audio } from '@remotion/media';
import { staticFile } from 'remotion';
import { Beat1Hook } from './beats/Beat1-Hook';
import { Beat2Numbers } from './beats/Beat2-Numbers';
import { Beat3Signal } from './beats/Beat3-Signal';
import { Beat4Promise } from './beats/Beat4-Promise';
import { Beat5CTA } from './beats/Beat5-CTA';
import { BEATS, TOTAL_DURATION } from './utils/timing';
import { COLORS } from './utils/colors';

export const SignalAd: React.FC = () => {
  const frame = useCurrentFrame();

  // Music volume: 0.35 base, fade out last 50 frames
  const musicVolume = interpolate(
    frame,
    [0, 10, TOTAL_DURATION - 50, TOTAL_DURATION],
    [0, 0.35, 0.35, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  return (
    <AbsoluteFill style={{ backgroundColor: COLORS.bg }}>
      {/* Beat 1: Hook */}
      <Sequence
        from={BEATS.hook.from}
        durationInFrames={BEATS.hook.duration}
        premountFor={30}
      >
        <AbsoluteFill>
          <Beat1Hook />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 2: Numbers */}
      <Sequence
        from={BEATS.numbers.from}
        durationInFrames={BEATS.numbers.duration}
        premountFor={30}
      >
        <AbsoluteFill>
          <Beat2Numbers />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 3: Signal Moment */}
      <Sequence
        from={BEATS.signal.from}
        durationInFrames={BEATS.signal.duration}
        premountFor={30}
      >
        <AbsoluteFill>
          <Beat3Signal />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 4: Promise */}
      <Sequence
        from={BEATS.promise.from}
        durationInFrames={BEATS.promise.duration}
        premountFor={30}
      >
        <AbsoluteFill>
          <Beat4Promise />
        </AbsoluteFill>
      </Sequence>

      {/* Beat 5: CTA */}
      <Sequence
        from={BEATS.cta.from}
        durationInFrames={BEATS.cta.duration}
        premountFor={30}
      >
        <AbsoluteFill>
          <Beat5CTA />
        </AbsoluteFill>
      </Sequence>

      {/* Music track */}
      <Audio
        src={staticFile('audio/music.mp3')}
        volume={musicVolume}
      />

      {/* Voiceover */}
      <Sequence from={BEATS.numbers.from}>
        <Audio
          src={staticFile('audio/voiceover.mp3')}
          volume={1}
        />
      </Sequence>
    </AbsoluteFill>
  );
};
