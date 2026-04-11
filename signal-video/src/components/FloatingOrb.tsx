import React from 'react';
import { useCurrentFrame } from 'remotion';
import { noise2D } from '@remotion/noise';

interface FloatingOrbProps {
  seed: string;
  size: number;
  color: string;
  startX: number;
  startY: number;
}

export function FloatingOrb({ seed, size, color, startX, startY }: FloatingOrbProps) {
  const frame = useCurrentFrame();

  // Slow organic drift using noise2D — scale time by 0.005 for very slow movement
  const driftX = noise2D(seed + '-x', frame * 0.005, 0) * 40;
  const driftY = noise2D(seed + '-y', 0, frame * 0.005) * 30;

  return (
    <div
      style={{
        position: 'absolute',
        left: startX - size / 2 + driftX,
        top: startY - size / 2 + driftY,
        width: size,
        height: size,
        borderRadius: '50%',
        background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
        pointerEvents: 'none',
      }}
    />
  );
}
