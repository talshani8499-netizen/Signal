import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import { COLORS, WAVE_PATH } from '../utils/colors';

export const Beat5CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Wave logo draws in (frames 0-40)
  const waveProgress = interpolate(frame, [5, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const evolved = evolvePath(waveProgress, WAVE_PATH);

  const waveOpacity = interpolate(frame, [5, 15], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "signal-ai.io" text fade up
  const textSpring = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const textOpacity = interpolate(frame, [30, 40], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textY = interpolate(textSpring, [0, 1], [30, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "Try Signal free" button
  const buttonSpring = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: { damping: 12, stiffness: 140 },
  });

  const buttonOpacity = interpolate(frame, [50, 60], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const buttonScale = interpolate(buttonSpring, [0, 1], [0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Button glow pulse
  const buttonGlow = interpolate(
    Math.sin((frame - 60) * 0.15),
    [-1, 1],
    [0.3, 0.7],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // URL at bottom
  const urlOpacity = interpolate(frame, [70, 85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Background subtle glow
  const bgGlow = interpolate(frame, [0, 60, 150], [0, 0.06, 0.04], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        backgroundColor: COLORS.bg,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at center, rgba(139,92,246,${bgGlow}) 0%, transparent 50%)`,
        }}
      />

      {/* Content centered */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 40,
        }}
      >
        {/* Wave logo */}
        <div style={{ opacity: waveOpacity }}>
          <svg viewBox="0 0 100 100" width={500} height={160} style={{ overflow: 'visible' }}>
            <defs>
              <linearGradient id="waveGrad5" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="33%" stopColor="#d946ef" />
                <stop offset="66%" stopColor="#f97316" />
                <stop offset="100%" stopColor="#3b82f6" />
              </linearGradient>
            </defs>
            <path
              d={WAVE_PATH}
              fill="none"
              stroke="url(#waveGrad5)"
              strokeWidth={7}
              strokeLinecap="round"
              strokeDasharray={evolved.strokeDasharray}
              strokeDashoffset={evolved.strokeDashoffset}
            />
          </svg>
        </div>

        {/* "signal-ai.io" brand text */}
        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            fontFamily: 'Inter, sans-serif',
            letterSpacing: '-0.02em',
            opacity: textOpacity,
            transform: `translateY(${textY}px)`,
            background: 'linear-gradient(135deg, #8b5cf6, #d946ef, #f97316, #3b82f6)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          signal-ai.io
        </div>

        {/* CTA button */}
        <div
          style={{
            opacity: buttonOpacity,
            transform: `scale(${buttonScale})`,
          }}
        >
          <div
            style={{
              padding: '24px 64px',
              borderRadius: 60,
              border: '2px solid rgba(139,92,246,0.6)',
              background: `rgba(139,92,246,${buttonGlow * 0.15})`,
              boxShadow: `0 0 ${30 + buttonGlow * 30}px rgba(139,92,246,${buttonGlow * 0.3}), inset 0 0 20px rgba(139,92,246,${buttonGlow * 0.1})`,
            }}
          >
            <div
              style={{
                fontSize: 36,
                fontWeight: 700,
                fontFamily: 'Inter, sans-serif',
                color: COLORS.white,
                letterSpacing: '0.02em',
              }}
            >
              Try Signal Free
            </div>
          </div>
        </div>

        {/* URL */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 500,
            fontFamily: 'JetBrains Mono, monospace',
            color: 'rgba(255,255,255,0.5)',
            opacity: urlOpacity,
            letterSpacing: '0.05em',
          }}
        >
          signal-ai.io
        </div>
      </div>
    </div>
  );
};
