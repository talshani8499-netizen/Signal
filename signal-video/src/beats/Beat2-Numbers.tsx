import React from 'react';
import {
  useCurrentFrame,
  interpolate,
  Img,
  staticFile,
  random,
} from 'remotion';
import { NumberCounter } from '../components/NumberCounter';
import { COLORS, THUMBNAIL_FILES } from '../utils/colors';

const NUMBERS = [
  { value: '14,000+', label: 'videos analyzed', startFrame: 0, duration: 60 },
  { value: '3.2x', label: 'more views for optimized reels', startFrame: 65, duration: 60 },
  { value: '89%', label: 'of creators post blind', startFrame: 130, duration: 70 },
] as const;

// Flash thumbnails between number transitions
const FLASH_FRAMES = [55, 57, 59, 120, 122, 124, 190, 192] as const;

export const Beat2Numbers: React.FC = () => {
  const frame = useCurrentFrame();

  // Determine which number is currently showing
  const activeNumber = NUMBERS.findIndex((n) => {
    const end = n.startFrame + n.duration;
    return frame >= n.startFrame && frame < end;
  });

  // Subtle background pulse
  const bgPulse = interpolate(
    Math.sin(frame * 0.15),
    [-1, 1],
    [0.02, 0.06],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  // Check if current frame is a flash frame
  const isFlashFrame = FLASH_FRAMES.some((f) => Math.abs(frame - f) < 2);

  // Pick a thumbnail for flash
  const thumbIndex = Math.floor(random(`thumb-${frame}`) * THUMBNAIL_FILES.length);
  const thumbFile = THUMBNAIL_FILES[thumbIndex];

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
      {/* Subtle radial gradient background */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at center, rgba(139,92,246,${bgPulse}) 0%, transparent 60%)`,
        }}
      />

      {/* Flash thumbnails between numbers */}
      {isFlashFrame && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Img
            src={staticFile(thumbFile)}
            style={{
              width: 700,
              height: 1000,
              objectFit: 'cover',
              borderRadius: 20,
              opacity: 0.3,
              transform: `scale(${1 + random(`scale-${frame}`) * 0.3}) rotate(${(random(`rot-${frame}`) - 0.5) * 10}deg)`,
            }}
          />
        </div>
      )}

      {/* Number counters - stacked in center */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 60px',
        }}
      >
        {NUMBERS.map((n, i) => {
          const exitFrame = n.startFrame + n.duration;
          const exitOpacity = interpolate(frame, [exitFrame - 8, exitFrame], [1, 0], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });
          const exitScale = interpolate(frame, [exitFrame - 8, exitFrame], [1, 0.85], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          });

          if (frame < n.startFrame || frame > exitFrame + 5) return null;

          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                opacity: exitOpacity,
                transform: `scale(${exitScale})`,
              }}
            >
              <NumberCounter
                endValue={n.value}
                label={n.label}
                appearFrame={n.startFrame}
                countDuration={25}
              />
            </div>
          );
        })}
      </div>

      {/* Progress dots at bottom */}
      <div
        style={{
          position: 'absolute',
          bottom: 200,
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: 16,
        }}
      >
        {NUMBERS.map((n, i) => {
          const isActive = i === activeNumber;
          return (
            <div
              key={i}
              style={{
                width: isActive ? 40 : 12,
                height: 12,
                borderRadius: 6,
                background: isActive
                  ? 'linear-gradient(90deg, #8b5cf6, #d946ef)'
                  : 'rgba(255,255,255,0.2)',
                transition: 'none',
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
