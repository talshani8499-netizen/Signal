import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { ReelGrid } from '../components/ReelGrid';
import { WaveScan } from '../components/WaveScan';
import { COLORS } from '../utils/colors';

export const Beat2_Scan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Wave draws from frame 5 to 50 (local time, which is 155-200 global)
  const waveProgress = interpolate(frame, [5, 50], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Grid fades out as wave passes
  const gridOpacity = interpolate(frame, [5, 60], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Center image appears at local frame 60 (global 210)
  const centerImageProgress = spring({
    frame: frame - 60,
    fps,
    config: { damping: 15, stiffness: 100 },
  });

  const centerImageScale = interpolate(centerImageProgress, [0, 1], [0.3, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Glow pulse behind center image
  const glowOpacity = frame > 60
    ? interpolate(frame, [60, 90, 120], [0, 0.6, 0.3], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      {/* Frozen grid fading out */}
      <div style={{ opacity: gridOpacity }}>
        <ReelGrid frozen={true} />
      </div>

      {/* Wave scan animation */}
      <WaveScan drawStartFrame={5} drawEndFrame={50} />

      {/* Glow behind center image */}
      {frame > 60 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 500,
            height: 500,
            transform: 'translate(-50%, -50%)',
            borderRadius: '50%',
            background: `radial-gradient(circle, ${COLORS.wavePurple}40 0%, transparent 70%)`,
            opacity: glowOpacity,
          }}
        />
      )}

      {/* Center image (winning reel pulled forward) */}
      {frame > 55 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            width: 360,
            height: 640,
            transform: `translate(-50%, -50%) scale(${centerImageScale})`,
            opacity: centerImageProgress,
            borderRadius: 12,
            overflow: 'hidden',
            boxShadow: '0 8px 40px rgba(0, 0, 0, 0.6)',
          }}
        >
          <Img
            src={staticFile('thumbnails/winning-twins-1.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
