import React from 'react';
import { Img, staticFile, useCurrentFrame } from 'remotion';
import { noise2D } from '@remotion/noise';
import type { TilePosition } from '../types';

interface ReelTileProps {
  readonly filename: string;
  readonly index: number;
  readonly basePosition: TilePosition;
  readonly frozen: boolean;
}

const ReelTileInner: React.FC<ReelTileProps> = ({
  filename,
  index,
  basePosition,
  frozen,
}) => {
  const frame = useCurrentFrame();
  const animFrame = frozen ? 150 : frame;

  const driftX = noise2D('tile-x', index * 0.1, animFrame * 0.005) * 15;
  const driftY = noise2D('tile-y', index * 0.1, animFrame * 0.005) * 15;

  return (
    <div
      style={{
        position: 'absolute',
        left: basePosition.x,
        top: basePosition.y,
        width: 240,
        height: 426,
        transform: `translate(${driftX}px, ${driftY}px) rotate(${basePosition.rotation}deg) scale(${basePosition.scale})`,
        borderRadius: 8,
        overflow: 'hidden',
        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)',
        filter: 'saturate(0.7)',
      }}
    >
      <Img
        src={staticFile(`thumbnails/${filename}`)}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </div>
  );
};

export const ReelTile = React.memo(ReelTileInner);
