import React from 'react';
import { useCurrentFrame, useVideoConfig, spring } from 'remotion';
import { COLORS } from '../utils/colors';
import type { BadgeVariant } from '../types';

interface GlassBadgeProps {
  readonly label: string;
  readonly variant: BadgeVariant;
  readonly appearFrame: number;
  readonly side: 'left' | 'right';
  readonly verticalOffset: number;
}

const GlassBadgeInner: React.FC<GlassBadgeProps> = ({
  label,
  variant,
  appearFrame,
  side,
  verticalOffset,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: frame - appearFrame,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  const isWinner = variant === 'winner';
  const bgColor = isWinner ? COLORS.winGreenBg : COLORS.failRedBg;
  const borderColor = isWinner ? COLORS.winGreenBorder : COLORS.failRedBorder;
  const textColor = isWinner ? COLORS.winGreen : COLORS.failRed;

  if (frame < appearFrame) return null;

  return (
    <div
      style={{
        position: 'absolute',
        [side]: 40,
        top: verticalOffset,
        background: bgColor,
        border: `1px solid ${borderColor}`,
        backdropFilter: 'blur(8px)',
        WebkitBackdropFilter: 'blur(8px)',
        borderRadius: 20,
        padding: '6px 14px',
        color: textColor,
        fontFamily: 'Inter',
        fontWeight: 600,
        fontSize: 13,
        transform: `scale(${progress})`,
        opacity: progress,
        whiteSpace: 'nowrap',
      }}
    >
      {label}
    </div>
  );
};

export const GlassBadge = React.memo(GlassBadgeInner);
