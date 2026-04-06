import React from 'react';
import { AbsoluteFill, staticFile } from 'remotion';
import { Video } from '@remotion/media';
import { ReelGrid } from '../components/ReelGrid';
import { REELS } from '../utils/timing';

export const Beat1_Flood: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: '#0A0A0A' }}>
      {/* Background video clips at low opacity */}
      {REELS.map((reel, i) => (
        <div
          key={reel}
          style={{
            position: 'absolute',
            top: i * 640,
            left: 0,
            width: 1080,
            height: 640,
            opacity: 0.3,
            filter: 'saturate(0.5) blur(2px)',
          }}
        >
          <Video
            src={staticFile(`reels/${reel}`)}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            volume={0}
          />
        </div>
      ))}

      {/* Thumbnail grid with noise drift */}
      <ReelGrid frozen={false} />
    </AbsoluteFill>
  );
};
