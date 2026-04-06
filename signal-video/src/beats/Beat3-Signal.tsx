import React from 'react';
import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Img,
  staticFile,
} from 'remotion';
import { evolvePath } from '@remotion/paths';
import { SlamText } from '../components/SlamText';
import { ComparisonReveal } from '../components/ComparisonReveal';
import { COLORS, WAVE_PATH } from '../utils/colors';

export const Beat3Signal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1: "UNTIL NOW" slam (frames 0-40)
  // Phase 2: Wave draws across (frames 30-70)
  // Phase 3: Thumbnail scan effect (frames 50-100)
  // Phase 4: Split comparison (frames 90-240)

  // Wave draw progress
  const waveProgress = interpolate(frame, [30, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const evolved = evolvePath(waveProgress, WAVE_PATH);

  const waveOpacity = interpolate(frame, [30, 35, 120, 140], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Scan line moving across thumbnail
  const scanX = interpolate(frame, [50, 90], [0, 100], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const scanOpacity = interpolate(frame, [50, 55, 85, 90], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Thumbnail appears
  const thumbOpacity = interpolate(frame, [45, 55, 90, 100], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const thumbScale = interpolate(frame, [45, 55], [0.9, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // "UNTIL NOW" text exit
  const textExitOpacity = interpolate(frame, [35, 45], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Flash on scan complete
  const flashOpacity = interpolate(frame, [88, 92, 98], [0, 0.4, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Background glow
  const glowIntensity = interpolate(frame, [30, 70, 140], [0, 0.08, 0.03], {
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
          background: `radial-gradient(ellipse at center, rgba(139,92,246,${glowIntensity}) 0%, transparent 60%)`,
        }}
      />

      {/* "UNTIL NOW" text */}
      {frame < 50 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            opacity: textExitOpacity,
          }}
        >
          <SlamText
            text="UNTIL NOW"
            color={COLORS.white}
            fontSize={110}
            appearFrame={0}
          />
        </div>
      )}

      {/* Wave logo drawing across center */}
      <div
        style={{
          position: 'absolute',
          top: frame < 100 ? '40%' : '15%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          opacity: waveOpacity,
        }}
      >
        <svg viewBox="0 0 100 100" width={700} height={200} style={{ overflow: 'visible' }}>
          <defs>
            <linearGradient id="waveGrad3" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="33%" stopColor="#d946ef" />
              <stop offset="66%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>
          </defs>
          <path
            d={WAVE_PATH}
            fill="none"
            stroke="url(#waveGrad3)"
            strokeWidth={6}
            strokeLinecap="round"
            strokeDasharray={evolved.strokeDasharray}
            strokeDashoffset={evolved.strokeDashoffset}
          />
        </svg>
      </div>

      {/* Scanning thumbnail */}
      {frame >= 45 && frame < 100 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) scale(${thumbScale})`,
            opacity: thumbOpacity,
            width: 500,
            height: 700,
            borderRadius: 20,
            overflow: 'hidden',
            border: '2px solid rgba(255,255,255,0.15)',
          }}
        >
          <Img
            src={staticFile('thumbnails/signal-analysis-1.jpg')}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
          {/* Scan line */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: `${scanX}%`,
              width: 4,
              height: '100%',
              background: 'linear-gradient(180deg, transparent, #8b5cf6, #d946ef, #f97316, transparent)',
              opacity: scanOpacity,
              boxShadow: '0 0 30px rgba(139,92,246,0.6), 0 0 60px rgba(217,70,239,0.3)',
            }}
          />
          {/* Scan overlay */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: `${scanX}%`,
              height: '100%',
              background: 'rgba(139,92,246,0.1)',
              borderRight: '1px solid rgba(139,92,246,0.3)',
            }}
          />
        </div>
      )}

      {/* Flash on scan */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundColor: 'white',
          opacity: flashOpacity,
        }}
      />

      {/* Comparison reveal after scan */}
      {frame >= 100 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          <ComparisonReveal
            appearFrame={100}
            leftImage="thumbnails/find-twins-1.jpg"
            rightImage="thumbnails/winning-twins-1.jpg"
            leftLabel="LOSER"
            rightLabel="WINNER"
            leftSublabel="Weak Hook"
            rightSublabel="Strong Hook"
          />
        </div>
      )}
    </div>
  );
};
