import { motion } from 'motion/react';
import { Eye, Heart } from 'lucide-react';
import type { TrendReel } from '@/src/types/Trend';

interface TopPerformerCardProps {
  readonly reel: TrendReel;
}

function formatViewCount(count: number): string {
  if (count >= 1_000_000) {
    return `${(count / 1_000_000).toFixed(1)}M`;
  }
  if (count >= 1_000) {
    return `${(count / 1_000).toFixed(0)}K`;
  }
  return String(count);
}

export function TopPerformerCard({ reel }: TopPerformerCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="w-48 shrink-0 cursor-pointer overflow-hidden rounded-xl border border-ink/10 bg-card shadow-sm transition-shadow hover:shadow-md"
    >
      <div className="relative aspect-[4/3]">
        <img
          src={reel.thumbnailUrl}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-ink/60 px-2 py-0.5 text-xs font-medium text-white">
          <Eye className="h-3 w-3" />
          {formatViewCount(reel.viewCount)}
        </div>
        <div className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-red/80 px-2 py-0.5 text-xs font-medium text-white">
          <Heart className="h-3 w-3" />
          {reel.likeRate}%
        </div>
      </div>
    </motion.div>
  );
}
