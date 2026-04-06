import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface SlamTextProps {
  readonly text: string;
  readonly color?: string;
  readonly fontSize?: number;
  readonly appearFrame: number;
  readonly exitFrame?: number;
  readonly style?: React.CSSProperties;
  readonly gradient?: boolean;
}

export const SlamText: React.FC<SlamTextProps> = ({
  text,
  color = '#ffffff',
  fontSize = 90,
  appearFrame,
  exitFrame,
  style,
  gradient = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - appearFrame;

  if (localFrame < 0) return null;

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 8, stiffness: 200 },
  });

  const scale = interpolate(enterSpring, [0, 1], [1.5, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(enterSpring, [0, 1], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const enterOpacity = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  let exitOpacity = 1;
  let exitScale = 1;

  if (exitFrame !== undefined) {
    const exitLocal = frame - exitFrame;
    if (exitLocal > 0) {
      exitOpacity = interpolate(exitLocal, [0, 8], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      exitScale = interpolate(exitLocal, [0, 8], [1, 0.7], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
    }
  }

  const finalScale = scale * exitScale;
  const finalOpacity = enterOpacity * exitOpacity;

  const textStyle: React.CSSProperties = {
    fontSize,
    fontWeight: 900,
    fontFamily: 'Inter, sans-serif',
    textTransform: 'uppercase' as const,
    letterSpacing: '-0.02em',
    lineHeight: 1.1,
    textAlign: 'center' as const,
    transform: `scale(${finalScale}) translateY(${translateY}px)`,
    opacity: finalOpacity,
    ...(gradient
      ? {
          background: 'linear-gradient(135deg, #8b5cf6, #d946ef, #f97316, #3b82f6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }
      : { color }),
    ...style,
  };

  return <div style={textStyle}>{text}</div>;
};
