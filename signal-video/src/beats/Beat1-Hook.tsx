import React from 'react';
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from 'remotion';
import { noise2D } from '@remotion/noise';
import { COLORS } from '../utils/colors';
import { THUMBNAILS } from '../utils/timing';
import { FloatingOrb } from '../components/FloatingOrb';
import { CreatorScoreCard } from '../components/CreatorScoreCard';
import { KPICard } from '../components/KPICard';

const BACKGROUND_THUMBS = [
  { file: THUMBNAILS[0], startX: 150, startY: 300, seed: 'thumb-a' },
  { file: THUMBNAILS[4], startX: 800, startY: 1200, seed: 'thumb-b' },
  { file: THUMBNAILS[9], startX: 500, startY: 1600, seed: 'thumb-c' },
];

interface KPIItem {
  value: string;
  label: string;
  valueColor?: string;
}

const KPI_DATA: readonly KPIItem[] = [
  { value: '23', label: 'Analyses' },
  { value: 'Top 12%', label: 'Niche Rank' },
  { value: '3.2x', label: 'Match Rate' },
  { value: '+8', label: 'This Month', valueColor: COLORS.winGreen },
];

export function Beat1Hook() {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.warmBg,
        fontFamily: 'Inter',
      }}
    >
      {/* Floating gradient orbs */}
      <FloatingOrb
        seed="orb-1"
        size={450}
        color={COLORS.orbLilac}
        startX={200}
        startY={400}
      />
      <FloatingOrb
        seed="orb-2"
        size={350}
        color={COLORS.orbPurple}
        startX={800}
        startY={900}
      />
      <FloatingOrb
        seed="orb-3"
        size={400}
        color={COLORS.orbLilac}
        startX={500}
        startY={1500}
      />

      {/* Background thumbnails — barely visible texture */}
      {BACKGROUND_THUMBS.map((thumb) => {
        const driftX = noise2D(thumb.seed + '-x', frame * 0.003, 0) * 20;
        const driftY = noise2D(thumb.seed + '-y', 0, frame * 0.003) * 15;

        return (
          <Img
            key={thumb.seed}
            src={staticFile(`thumbnails/${thumb.file}`)}
            style={{
              position: 'absolute',
              left: thumb.startX - 100 + driftX,
              top: thumb.startY - 75 + driftY,
              width: 200,
              height: 150,
              objectFit: 'cover',
              borderRadius: 12,
              opacity: 0.08,
              pointerEvents: 'none',
            }}
          />
        );
      })}

      {/* Main content — centered vertically */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'flex-start',
          paddingTop: '30%',
        }}
      >
        {/* Creator Score Card — hero element */}
        <CreatorScoreCard appearFrame={5} />

        {/* KPI Cards — 4-column row */}
        <div
          style={{
            display: 'flex',
            gap: 16,
            marginTop: 40,
            justifyContent: 'center',
          }}
        >
          {KPI_DATA.map((kpi, index) => (
            <KPICard
              key={kpi.label}
              value={kpi.value}
              label={kpi.label}
              appearFrame={50 + index * 6}
              valueColor={kpi.valueColor}
            />
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
}
