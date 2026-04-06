import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';

interface NumberCounterProps {
  readonly endValue: string;
  readonly label: string;
  readonly appearFrame: number;
  readonly countDuration?: number;
}

function parseNumericPart(value: string): { numeric: number; prefix: string; suffix: string } {
  const match = value.match(/^([^0-9]*)([0-9,.]+)(.*)$/);
  if (!match) return { numeric: 0, prefix: '', suffix: value };
  return {
    prefix: match[1],
    numeric: parseFloat(match[2].replace(/,/g, '')),
    suffix: match[3],
  };
}

function formatWithCommas(n: number, hasDecimal: boolean): string {
  if (hasDecimal) {
    return n.toFixed(1).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  return Math.round(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export const NumberCounter: React.FC<NumberCounterProps> = ({
  endValue,
  label,
  appearFrame,
  countDuration = 25,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - appearFrame;
  if (localFrame < 0) return null;

  const { numeric, prefix, suffix } = parseNumericPart(endValue);
  const hasDecimal = endValue.includes('.');

  const countProgress = interpolate(localFrame, [0, countDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const currentNumber = numeric * countProgress;
  const displayNumber = formatWithCommas(currentNumber, hasDecimal);
  const displayValue = `${prefix}${displayNumber}${suffix}`;

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 10, stiffness: 180 },
  });

  const scale = interpolate(enterSpring, [0, 1], [1.4, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const translateY = interpolate(enterSpring, [0, 1], [40, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        transform: `scale(${scale}) translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div
        style={{
          fontSize: 140,
          fontWeight: 900,
          fontFamily: 'Inter, sans-serif',
          letterSpacing: '-0.03em',
          lineHeight: 1,
          background: 'linear-gradient(135deg, #8b5cf6, #d946ef, #f97316, #3b82f6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
        }}
      >
        {displayValue}
      </div>
      <div
        style={{
          fontSize: 32,
          fontWeight: 600,
          fontFamily: 'Inter, sans-serif',
          color: 'rgba(255, 255, 255, 0.85)',
          marginTop: 16,
          textAlign: 'center',
          letterSpacing: '0.02em',
          textTransform: 'uppercase',
        }}
      >
        {label}
      </div>
    </div>
  );
};
