import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { evolvePath } from '@remotion/paths';
import { WAVE_LOGO_PATH, WAVE_LOGO_STROKE_WIDTH } from '../utils/wavePath';
import { COLORS } from '../utils/colors';
import { LightSweep } from './LightSweep';

interface SignalLogoProps {
  readonly drawStartFrame: number;
  readonly drawEndFrame: number;
  readonly textAppearFrame: number;
  readonly ctaAppearFrame: number;
  readonly sweepStartFrame: number;
  readonly sweepEndFrame: number;
}

export const SignalLogo: React.FC<SignalLogoProps> = ({
  drawStartFrame,
  drawEndFrame,
  textAppearFrame,
  ctaAppearFrame,
  sweepStartFrame,
  sweepEndFrame,
}) => {
  const frame = useCurrentFrame();

  const drawProgress = interpolate(
    frame,
    [drawStartFrame, drawEndFrame],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const textOpacity = interpolate(
    frame,
    [textAppearFrame, textAppearFrame + 20],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const ctaOpacity = interpolate(
    frame,
    [ctaAppearFrame, ctaAppearFrame + 20],
    [0, 1],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  if (frame < drawStartFrame) return null;

  const evolved = evolvePath(drawProgress, WAVE_LOGO_PATH);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Wave logo */}
      <div style={{ position: 'relative', width: 400, height: 200 }}>
        <svg
          width={400}
          height={200}
          viewBox="300 800 480 320"
          style={{ overflow: 'visible' }}
        >
          <defs>
            <linearGradient id="logoGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="30%" stopColor="#d946ef" />
              <stop offset="70%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
            <filter id="logoGlow">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <path
            d={evolved.d}
            stroke="url(#logoGrad)"
            strokeWidth={WAVE_LOGO_STROKE_WIDTH}
            strokeLinecap="round"
            fill="none"
            strokeDasharray={evolved.strokeDasharray}
            strokeDashoffset={evolved.strokeDashoffset}
            filter="url(#logoGlow)"
          />
        </svg>
        <LightSweep
          startFrame={sweepStartFrame}
          endFrame={sweepEndFrame}
          width={400}
          height={200}
        />
      </div>

      {/* Brand name */}
      <div
        style={{
          marginTop: 24,
          fontFamily: 'Inter',
          fontWeight: 700,
          fontSize: 28,
          color: COLORS.textPrimary,
          opacity: textOpacity,
        }}
      >
        signal<span style={{ color: COLORS.textTertiary }}>.ai</span>
      </div>

      {/* CTA */}
      <div
        style={{
          marginTop: 12,
          fontFamily: 'Inter',
          fontWeight: 500,
          fontSize: 18,
          color: COLORS.textSecondary,
          opacity: ctaOpacity,
        }}
      >
        Try Signal free
      </div>

      {/* URL */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          fontFamily: 'JetBrains Mono',
          fontWeight: 400,
          fontSize: 12,
          color: COLORS.textTertiary,
          opacity: ctaOpacity,
        }}
      >
        signal-ai.io
      </div>
    </div>
  );
};
