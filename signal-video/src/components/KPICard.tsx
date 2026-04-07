import React from 'react';
import { useCurrentFrame, interpolate } from 'remotion';
import { COLORS } from '../utils/colors';
import { ELASTIC_OUT } from '../utils/easing';

interface KPICardProps {
  value: string;
  label: string;
  appearFrame: number;
  valueColor?: string;
}

export function KPICard({ value, label, appearFrame, valueColor }: KPICardProps) {
  const frame = useCurrentFrame();

  // Elastic entrance
  const entranceProgress = interpolate(frame, [appearFrame, appearFrame + 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: ELASTIC_OUT,
  });

  const translateY = interpolate(entranceProgress, [0, 1], [60, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scale = interpolate(entranceProgress, [0, 1], [0.85, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const opacity = interpolate(frame, [appearFrame, appearFrame + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle breathe/float after settling (starts 30 frames after appear)
  const breatheStart = appearFrame + 30;
  const breathePhase = frame > breatheStart ? (frame - breatheStart) * 0.08 : 0;
  const breatheY = frame > breatheStart ? Math.sin(breathePhase) * 1.5 : 0;

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY + breatheY}px) scale(${scale})`,
        backgroundColor: COLORS.card,
        borderRadius: 16,
        padding: 20,
        width: 220,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxShadow: '0 2px 12px rgba(0, 0, 0, 0.06)',
      }}
    >
      <span
        style={{
          fontFamily: 'Inter',
          fontWeight: 700,
          fontSize: 32,
          color: valueColor ?? COLORS.ink,
          lineHeight: 1.2,
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontFamily: 'Inter',
          fontWeight: 400,
          fontSize: 14,
          color: COLORS.inkLight,
          marginTop: 6,
        }}
      >
        {label}
      </span>
    </div>
  );
}
