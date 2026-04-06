import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';

interface LightSweepProps {
  readonly startFrame: number;
  readonly endFrame: number;
  readonly width: number;
  readonly height: number;
}

export const LightSweep: React.FC<LightSweepProps> = ({
  startFrame,
  endFrame,
  width,
  height,
}) => {
  const frame = useCurrentFrame();

  const sweepX = interpolate(frame, [startFrame, endFrame], [-30, 130], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (frame < startFrame || frame > endFrame) return null;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width,
        height,
        background: `linear-gradient(105deg, transparent ${sweepX - 10}%, rgba(255,255,255,0.25) ${sweepX}%, transparent ${sweepX + 10}%)`,
        pointerEvents: 'none',
      }}
    />
  );
};
