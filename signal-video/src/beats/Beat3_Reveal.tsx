import React from 'react';
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { ComparisonPanel } from '../components/ComparisonPanel';
import { GlassBadge } from '../components/GlassBadge';
import { COLORS } from '../utils/colors';
import { COMPARISON_PAIRS, BADGE_PAIRS } from '../utils/timing';

export const Beat3_Reveal: React.FC = () => {
  const frame = useCurrentFrame();

  // Pair 1: frames 0-120 (global 360-480)
  // Pair 2: frames 120-330 (global 480-690)
  const pair1ExitFrame = 120;
  const pair2EnterFrame = 120;

  // Slow zoom on pair 2 hold (frames 240-330)
  const holdZoom = interpolate(frame, [240, 330], [1.0, 1.05], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ background: COLORS.bg }}>
      {/* Pair 1 */}
      <ComparisonPanel
        loserImage={COMPARISON_PAIRS[0][0]}
        winnerImage={COMPARISON_PAIRS[0][1]}
        enterFrame={0}
        exitFrame={pair1ExitFrame}
      />

      {/* Pair 1 badges */}
      <GlassBadge label={BADGE_PAIRS[0][0][0]} variant="loser" appearFrame={15} side="left" verticalOffset={700} />
      <GlassBadge label={BADGE_PAIRS[0][1][0]} variant="winner" appearFrame={23} side="right" verticalOffset={700} />
      <GlassBadge label={BADGE_PAIRS[0][0][1]} variant="loser" appearFrame={31} side="left" verticalOffset={800} />
      <GlassBadge label={BADGE_PAIRS[0][1][1]} variant="winner" appearFrame={39} side="right" verticalOffset={800} />

      {/* Pair 2 with zoom */}
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${holdZoom})`, transformOrigin: 'center center' }}>
        <ComparisonPanel
          loserImage={COMPARISON_PAIRS[1][0]}
          winnerImage={COMPARISON_PAIRS[1][1]}
          enterFrame={pair2EnterFrame}
          exitFrame={null}
        />
      </div>

      {/* Pair 2 badges */}
      <GlassBadge label={BADGE_PAIRS[1][0][0]} variant="loser" appearFrame={150} side="left" verticalOffset={700} />
      <GlassBadge label={BADGE_PAIRS[1][1][0]} variant="winner" appearFrame={158} side="right" verticalOffset={700} />
      <GlassBadge label={BADGE_PAIRS[1][0][1]} variant="loser" appearFrame={166} side="left" verticalOffset={800} />
      <GlassBadge label={BADGE_PAIRS[1][1][1]} variant="winner" appearFrame={174} side="right" verticalOffset={800} />
    </AbsoluteFill>
  );
};
