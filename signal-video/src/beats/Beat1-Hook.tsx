import React from 'react';
import {
  useCurrentFrame,
  interpolate,
} from 'remotion';
import { Video } from '@remotion/media';
import { staticFile } from 'remotion';
import { SlamText } from '../components/SlamText';
import { COLORS } from '../utils/colors';

export const Beat1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Background reel video - tilted phone mockup
  const videoOpacity = interpolate(frame, [5, 15], [0, 0.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const videoScale = interpolate(frame, [5, 60], [1.05, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Shake effect for "ARE DYING" (frames 45-55)
  const shakeIntensity = interpolate(frame, [45, 48, 55], [0, 6, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const shakeX = Math.sin(frame * 2.5) * shakeIntensity;
  const shakeY = Math.cos(frame * 3.1) * shakeIntensity;

  // Vignette pulse
  const vignetteOpacity = interpolate(frame, [45, 55, 70], [0.3, 0.7, 0.4], {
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
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Background reel video */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: 500,
          height: 890,
          transform: `translate(-50%, -50%) rotate(-5deg) scale(${videoScale})`,
          opacity: videoOpacity,
          borderRadius: 40,
          overflow: 'hidden',
          border: '3px solid rgba(255,255,255,0.1)',
        }}
      >
        <Video
          src={staticFile('reels/reel-food.mp4')}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          playbackRate={1.5}
        />
      </div>

      {/* Dark overlay to ensure text readability */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse at center, rgba(10,10,10,${vignetteOpacity}) 0%, rgba(10,10,10,0.95) 70%)`,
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
          gap: 10,
          padding: '0 60px',
        }}
      >
        <SlamText
          text="YOUR REELS"
          color={COLORS.white}
          fontSize={100}
          appearFrame={8}
          exitFrame={80}
        />
        <SlamText
          text="ARE DYING"
          color={COLORS.red}
          fontSize={110}
          appearFrame={35}
          exitFrame={80}
          style={{ textShadow: '0 0 60px rgba(239, 68, 68, 0.5)' }}
        />
      </div>

      {/* Bottom flash line */}
      {frame > 35 && (
        <div
          style={{
            position: 'absolute',
            bottom: 300,
            left: '50%',
            transform: 'translateX(-50%)',
            width: interpolate(frame, [35, 50], [0, 600], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
            height: 3,
            background: 'linear-gradient(90deg, transparent, #ef4444, transparent)',
            opacity: interpolate(frame, [35, 50, 75], [0, 0.8, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        />
      )}
    </div>
  );
};
