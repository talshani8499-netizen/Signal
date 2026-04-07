import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../utils/colors';
import { ELASTIC_OUT } from '../utils/easing';

interface CreatorScoreCardProps {
  appearFrame: number;
}

export function CreatorScoreCard({ appearFrame }: CreatorScoreCardProps) {
  const frame = useCurrentFrame();

  // Entrance animation — elastic overshoot
  const entranceProgress = interpolate(frame, [appearFrame, appearFrame + 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ELASTIC_OUT,
  });

  const translateY = interpolate(entranceProgress, [0, 1], [80, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(entranceProgress, [0, 1], [0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(frame, [appearFrame, appearFrame + 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Counter animation: 0 → 72 over frames 10–70
  const counterValue = Math.round(
    interpolate(frame, [10, 70], [0, 72], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  // Progress bar synced with counter
  const progressWidth = interpolate(frame, [10, 70], [0, 72], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Trend indicator fades in at frame 75
  const trendOpacity = interpolate(frame, [75, 90], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px) scale(${scale})`,
        backgroundColor: COLORS.darkCard,
        borderRadius: 24,
        padding: 40,
        width: 800,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      {/* Score number */}
      <div
        style={{
          display: 'flex',
          alignItems: 'baseline',
          justifyContent: 'center',
        }}
      >
        <span
          style={{
            fontFamily: 'Inter',
            fontWeight: 900,
            fontSize: 140,
            color: '#FFFFFF',
            lineHeight: 1,
          }}
        >
          {counterValue}
        </span>
        <span
          style={{
            fontFamily: 'Inter',
            fontWeight: 500,
            fontSize: 28,
            color: 'rgba(255, 255, 255, 0.4)',
            marginLeft: 8,
          }}
        >
          /100
        </span>
      </div>

      {/* Progress bar */}
      <div
        style={{
          width: '100%',
          height: 8,
          borderRadius: 4,
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          marginTop: 24,
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            width: `${progressWidth}%`,
            height: '100%',
            borderRadius: 4,
            backgroundColor: COLORS.lilacDark,
          }}
        />
      </div>

      {/* Trend indicator */}
      <div
        style={{
          opacity: trendOpacity,
          display: 'flex',
          alignItems: 'center',
          marginTop: 16,
          gap: 6,
        }}
      >
        <span
          style={{
            fontFamily: 'Inter',
            fontWeight: 500,
            fontSize: 16,
            color: COLORS.winGreen,
          }}
        >
          ▲ +8 pts this month
        </span>
      </div>
    </div>
  );
}
