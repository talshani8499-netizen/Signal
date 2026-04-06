import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { evolvePath } from '@remotion/paths';
import { WAVE_SCAN_PATH, WAVE_STROKE_WIDTH } from '../utils/wavePath';

interface WaveScanProps {
  readonly drawStartFrame: number;
  readonly drawEndFrame: number;
}

export const WaveScan: React.FC<WaveScanProps> = ({
  drawStartFrame,
  drawEndFrame,
}) => {
  const frame = useCurrentFrame();

  const progress = interpolate(frame, [drawStartFrame, drawEndFrame], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (frame < drawStartFrame) return null;

  const evolved = evolvePath(progress, WAVE_SCAN_PATH);

  return (
    <svg
      width={1080}
      height={1920}
      viewBox="0 0 1080 1920"
      style={{ position: 'absolute', top: 0, left: 0 }}
    >
      <defs>
        <linearGradient id="waveGrad" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="30%" stopColor="#d946ef" />
          <stop offset="70%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#3b82f6" />
        </linearGradient>
        <filter id="waveGlow">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <path
        d={evolved.d}
        stroke="url(#waveGrad)"
        strokeWidth={WAVE_STROKE_WIDTH}
        strokeLinecap="round"
        fill="none"
        strokeDasharray={evolved.strokeDasharray}
        strokeDashoffset={evolved.strokeDashoffset}
        filter="url(#waveGlow)"
      />
    </svg>
  );
};
