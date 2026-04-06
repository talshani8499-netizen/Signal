import React from 'react';
import { useCurrentFrame, useVideoConfig, spring, interpolate } from 'remotion';
import { evolvePath } from '@remotion/paths';
import { WAVE_PATH } from '../utils/colors';

interface WaveScanProps {
  readonly appearFrame: number;
  readonly drawDuration?: number;
  readonly width?: number;
  readonly height?: number;
  readonly strokeWidth?: number;
}

export const WaveScan: React.FC<WaveScanProps> = ({
  appearFrame,
  drawDuration = 30,
  width = 600,
  height = 200,
  strokeWidth = 8,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const localFrame = frame - appearFrame;
  if (localFrame < 0) return null;

  const drawProgress = interpolate(localFrame, [0, drawDuration], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const enterSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  const opacity = interpolate(enterSpring, [0, 1], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const evolved = evolvePath(drawProgress, WAVE_PATH);

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity,
      }}
    >
      <svg
        viewBox="0 0 100 100"
        width={width}
        height={height}
        style={{ overflow: 'visible' }}
      >
        <defs>
          <linearGradient id="waveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="33%" stopColor="#d946ef" />
            <stop offset="66%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
        <path
          d={WAVE_PATH}
          fill="none"
          stroke="url(#waveGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={evolved.strokeDasharray}
          strokeDashoffset={evolved.strokeDashoffset}
        />
      </svg>
    </div>
  );
};
