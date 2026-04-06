import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  Img,
  staticFile,
  random,
} from 'remotion';
import { SlamText } from '../components/SlamText';
import { COLORS, THUMBNAIL_FILES } from '../utils/colors';

export const Beat4Promise: React.FC = () => {
  const frame = useCurrentFrame();

  // Background grid of thumbnails at low opacity, slowly drifting
  const gridDrift = interpolate(frame, [0, 210], [0, -50], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Red slash through "GUESSING"
  const slashProgress = interpolate(frame, [70, 85], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Glow pulse on "WINNING"
  const glowPulse = interpolate(
    Math.sin((frame - 150) * 0.2),
    [-1, 1],
    [0.3, 0.8],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const glowOpacity = frame >= 150 ? glowPulse : 0;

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
      {/* Background thumbnail grid */}
      <div
        style={{
          position: 'absolute',
          inset: -100,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gridTemplateRows: 'repeat(6, 1fr)',
          gap: 8,
          opacity: 0.12,
          transform: `translateY(${gridDrift}px)`,
        }}
      >
        {Array.from({ length: 24 }).map((_, i) => {
          const thumbIdx = Math.floor(random(`grid-${i}`) * THUMBNAIL_FILES.length);
          return (
            <Img
              key={i}
              src={staticFile(THUMBNAIL_FILES[thumbIdx])}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: 8,
              }}
            />
          );
        })}
      </div>

      {/* Dark overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(ellipse at center, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.95) 70%)',
        }}
      />

      {/* Text content */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          padding: '0 80px',
        }}
      >
        {/* Line 1: STOP */}
        <SlamText
          text="STOP"
          color={COLORS.white}
          fontSize={100}
          appearFrame={10}
          exitFrame={100}
        />

        {/* Line 2: GUESSING with red slash */}
        <div style={{ position: 'relative' }}>
          <SlamText
            text="GUESSING"
            color={COLORS.red}
            fontSize={100}
            appearFrame={35}
            exitFrame={100}
          />
          {/* Red slash line */}
          {frame >= 70 && (
            <div
              style={{
                position: 'absolute',
                top: '50%',
                left: '-5%',
                width: `${slashProgress * 110}%`,
                height: 8,
                background: '#ef4444',
                transform: 'rotate(-8deg)',
                borderRadius: 4,
                boxShadow: '0 0 20px rgba(239,68,68,0.5)',
              }}
            />
          )}
        </div>

        {/* Line 3: START */}
        <div style={{ marginTop: 40 }}>
          <SlamText
            text="START"
            color={COLORS.white}
            fontSize={100}
            appearFrame={110}
            exitFrame={200}
          />
        </div>

        {/* Line 4: WINNING with glow */}
        <div style={{ position: 'relative' }}>
          <SlamText
            text="WINNING"
            color={COLORS.green}
            fontSize={110}
            appearFrame={140}
            exitFrame={200}
            style={{
              textShadow: `0 0 ${40 + glowOpacity * 40}px rgba(34, 197, 94, ${glowOpacity})`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
