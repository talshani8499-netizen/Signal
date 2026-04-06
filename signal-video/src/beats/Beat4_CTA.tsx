import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { WaveScan } from '../components/WaveScan';
import { SignalLogo } from '../components/SignalLogo';
import { COLORS } from '../utils/colors';

export const Beat4_CTA: React.FC = () => {
  const frame = useCurrentFrame();

  // Wave wipe clears the screen (first 30 frames = global 690-720)
  const wipeOpacity = interpolate(frame, [0, 30], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      {/* Logo, text, CTA — all timing relative to local frame */}
      <SignalLogo
        drawStartFrame={30}
        drawEndFrame={90}
        textAppearFrame={90}
        ctaAppearFrame={120}
        sweepStartFrame={160}
        sweepEndFrame={210}
      />

      {/* Wave wipe overlay (fading out from previous beat) */}
      {frame < 30 && (
        <div style={{ position: 'absolute', inset: 0, opacity: wipeOpacity }}>
          <WaveScan drawStartFrame={0} drawEndFrame={30} />
        </div>
      )}
    </AbsoluteFill>
  );
};
