import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate, Img, staticFile } from 'remotion';

interface ComparisonRevealProps {
  readonly appearFrame: number;
  readonly leftImage: string;
  readonly rightImage: string;
  readonly leftLabel: string;
  readonly rightLabel: string;
  readonly leftSublabel: string;
  readonly rightSublabel: string;
}

export const ComparisonReveal: React.FC<ComparisonRevealProps> = ({
  appearFrame,
  leftImage,
  rightImage,
  leftLabel,
  rightLabel,
  leftSublabel,
  rightSublabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - appearFrame;
  if (localFrame < 0) return null;

  // Phase 1: single image appears centered (frames 0-15)
  const imageEnter = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  // Phase 2: split apart (frames 15-30)
  const splitProgress = interpolate(localFrame, [15, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const splitSpring = spring({
    frame: Math.max(0, localFrame - 15),
    fps,
    config: { damping: 10, stiffness: 140 },
  });

  const splitOffset = splitSpring * 200;

  // Phase 3: labels fly in (frames 25-40)
  const labelSpring = spring({
    frame: Math.max(0, localFrame - 25),
    fps,
    config: { damping: 8, stiffness: 200 },
  });

  const labelOpacity = interpolate(localFrame, [25, 30], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const labelScale = interpolate(labelSpring, [0, 1], [1.5, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const imageScale = interpolate(imageEnter, [0, 1], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const imageOpacity = interpolate(localFrame, [0, 5], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const cardStyle = (side: 'left' | 'right'): React.CSSProperties => ({
    width: 380,
    borderRadius: 20,
    overflow: 'hidden',
    border: `3px solid ${side === 'left' ? '#ef4444' : '#22c55e'}`,
    transform: `translateX(${side === 'left' ? -splitOffset : splitOffset}px) scale(${imageScale})`,
    opacity: imageOpacity,
    position: 'relative',
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 40,
        width: '100%',
      }}
    >
      {/* Left - Loser */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={cardStyle('left')}>
          <Img
            src={staticFile(leftImage)}
            style={{ width: '100%', height: 500, objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(transparent, rgba(239, 68, 68, 0.8))',
              height: 100,
            }}
          />
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            fontFamily: 'Inter, sans-serif',
            color: '#ef4444',
            opacity: labelOpacity,
            transform: `scale(${labelScale})`,
            textTransform: 'uppercase',
          }}
        >
          {leftLabel}
        </div>
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            fontFamily: 'Inter, sans-serif',
            color: 'rgba(255,255,255,0.7)',
            opacity: labelOpacity,
          }}
        >
          {leftSublabel}
        </div>
      </div>

      {/* Right - Winner */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
        <div style={cardStyle('right')}>
          <Img
            src={staticFile(rightImage)}
            style={{ width: '100%', height: 500, objectFit: 'cover' }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              background: 'linear-gradient(transparent, rgba(34, 197, 94, 0.8))',
              height: 100,
            }}
          />
        </div>
        <div
          style={{
            fontSize: 48,
            fontWeight: 900,
            fontFamily: 'Inter, sans-serif',
            color: '#22c55e',
            opacity: labelOpacity,
            transform: `scale(${labelScale})`,
            textTransform: 'uppercase',
          }}
        >
          {rightLabel}
        </div>
        <div
          style={{
            fontSize: 24,
            fontWeight: 600,
            fontFamily: 'Inter, sans-serif',
            color: 'rgba(255,255,255,0.7)',
            opacity: labelOpacity,
          }}
        >
          {rightSublabel}
        </div>
      </div>
    </div>
  );
};
