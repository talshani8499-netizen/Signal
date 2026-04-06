import React, { useMemo } from 'react';
import { useCurrentFrame, interpolate, random } from 'remotion';
import { ReelTile } from './ReelTile';
import { THUMBNAILS, BEATS, WIDTH } from '../utils/timing';
import type { TilePosition } from '../types';

interface ReelGridProps {
  readonly frozen: boolean;
}

const COLS = 4;
const TILE_W = 240;
const TILE_H = 426;
const GAP = 12;

export const ReelGrid: React.FC<ReelGridProps> = ({ frozen }) => {
  const frame = useCurrentFrame();

  const positions: ReadonlyArray<TilePosition> = useMemo(() => {
    return THUMBNAILS.map((_, i) => {
      const col = i % COLS;
      const row = Math.floor(i / COLS);
      const x = col * (TILE_W + GAP) + (WIDTH - COLS * (TILE_W + GAP) + GAP) / 2;
      const y = row * (TILE_H + GAP) + 100;
      const rotation = (random(`rot-${i}`) - 0.5) * 10;
      const scale = 0.9 + random(`scale-${i}`) * 0.2;
      return { x, y, rotation, scale };
    });
  }, []);

  const zoomFrame = frozen ? BEATS.flood.duration : frame;
  const zoom = interpolate(zoomFrame, [0, BEATS.flood.duration], [1.0, 1.15], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        transform: `scale(${zoom})`,
        transformOrigin: 'center center',
      }}
    >
      {THUMBNAILS.map((filename, i) => (
        <ReelTile
          key={filename}
          filename={filename}
          index={i}
          basePosition={positions[i]}
          frozen={frozen}
        />
      ))}
    </div>
  );
};
