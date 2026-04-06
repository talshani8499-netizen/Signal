import React from 'react';
import { Img, staticFile, useCurrentFrame, interpolate, spring, useVideoConfig } from 'remotion';
import { COLORS } from '../utils/colors';

interface ComparisonPanelProps {
  readonly loserImage: string;
  readonly winnerImage: string;
  readonly enterFrame: number;
  readonly exitFrame: number | null;
}

export const ComparisonPanel: React.FC<ComparisonPanelProps> = ({
  loserImage,
  winnerImage,
  enterFrame,
  exitFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 15, stiffness: 120 },
  });

  const exitProgress = exitFrame !== null
    ? interpolate(frame, [exitFrame, exitFrame + 15], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const translateX = exitProgress * -1080;
  const scale = interpolate(enterProgress, [0, 1], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (frame < enterFrame) return null;

  const panelStyle: React.CSSProperties = {
    width: '50%',
    height: '100%',
    position: 'relative',
    overflow: 'hidden',
  };

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        display: 'flex',
        transform: `translateX(${translateX}px) scale(${scale})`,
        opacity: enterProgress,
      }}
    >
      {/* Loser side */}
      <div style={panelStyle}>
        <Img
          src={staticFile(`thumbnails/${loserImage}`)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: COLORS.failRedBg,
          }}
        />
      </div>

      {/* Divider */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          bottom: 0,
          width: 1,
          background: 'rgba(255, 255, 255, 0.5)',
          zIndex: 10,
        }}
      />

      {/* Winner side */}
      <div style={panelStyle}>
        <Img
          src={staticFile(`thumbnails/${winnerImage}`)}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: COLORS.winGreenBg,
          }}
        />
      </div>
    </div>
  );
};
