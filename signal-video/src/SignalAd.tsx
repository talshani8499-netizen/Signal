import React from 'react';
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, staticFile } from 'remotion';
import { Audio } from '@remotion/media';
import { Beat1_Flood } from './beats/Beat1_Flood';
import { Beat2_Scan } from './beats/Beat2_Scan';
import { Beat3_Reveal } from './beats/Beat3_Reveal';
import { Beat4_CTA } from './beats/Beat4_CTA';
import { BEATS, FPS } from './utils/timing';

// SFX URLs from @remotion/sfx
const SFX_WHOOSH = 'https://remotion.media/whoosh.wav';
const SFX_CLICK = 'https://remotion.media/mouse-click.wav';
const SFX_BOOM = 'https://remotion.media/vine-boom.wav';

const SignalAd: React.FC = () => {
  const frame = useCurrentFrame();

  // Music volume: fade out in last 50 frames (850-900)
  const musicVolume = (f: number) => {
    return interpolate(f, [800, 850], [0.4, 0], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });
  };

  return (
    <AbsoluteFill style={{ background: '#0A0A0A' }}>
      {/* === VISUAL LAYERS === */}

      <Sequence from={BEATS.flood.from} durationInFrames={BEATS.flood.duration} premountFor={30}>
        <Beat1_Flood />
      </Sequence>

      <Sequence from={BEATS.scan.from} durationInFrames={BEATS.scan.duration} premountFor={30}>
        <Beat2_Scan />
      </Sequence>

      <Sequence from={BEATS.reveal.from} durationInFrames={BEATS.reveal.duration} premountFor={30}>
        <Beat3_Reveal />
      </Sequence>

      <Sequence from={BEATS.cta.from} durationInFrames={BEATS.cta.duration} premountFor={30}>
        <Beat4_CTA />
      </Sequence>

      {/* === AUDIO LAYERS === */}

      {/* Background music — full duration with fade out */}
      <Audio
        src={staticFile('audio/music.mp3')}
        volume={musicVolume}
        trimBefore={0}
        trimAfter={900 / FPS}
      />

      {/* Voiceover */}
      <Audio
        src={staticFile('audio/voiceover.mp3')}
        volume={1}
      />

      {/* SFX: Whoosh on wave scan start (frame 155) */}
      <Sequence from={155} durationInFrames={30}>
        <Audio src={SFX_WHOOSH} volume={0.5} />
      </Sequence>

      {/* SFX: Sub-bass hit when center image lands (frame 210) */}
      <Sequence from={210} durationInFrames={60}>
        <Audio src={SFX_BOOM} volume={0.6} />
      </Sequence>

      {/* SFX: Badge click sounds in Beat 3 */}
      {[375, 383, 391, 399, 510, 518, 526, 534].map((f) => (
        <Sequence key={f} from={f} durationInFrames={15}>
          <Audio src={SFX_CLICK} volume={0.2} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};

export default SignalAd;
