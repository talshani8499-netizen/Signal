import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Heart, Eye } from 'lucide-react';
import type { Neighbor } from '@/src/types/Analysis';

interface NeighborCardProps {
  readonly neighbor: Neighbor;
  readonly type: 'winner' | 'underperformer';
}

function formatViewCount(count: number): string {
  if (count >= 1_000_000) return `${(count / 1_000_000).toFixed(1)}M`;
  if (count >= 1_000) return `${(count / 1_000).toFixed(1)}K`;
  return count.toString();
}

export function NeighborCard({ neighbor, type }: NeighborCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleExpand = useCallback(() => {
    setIsExpanded((prev) => !prev);
  }, []);

  const matchColor = type === 'winner'
    ? 'bg-green/20 text-green-dark'
    : 'bg-red/20 text-red-dark';

  return (
    <button
      onClick={toggleExpand}
      className="w-full text-left bg-card rounded-xl border border-ink/10 p-3 hover:border-ink/20 transition-colors"
    >
      <div className="flex items-start gap-3">
        <img
          src={neighbor.thumbnailUrl}
          alt={neighbor.title}
          className="w-14 h-22 rounded-lg object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <p className={`text-sm font-medium leading-snug ${isExpanded ? '' : 'line-clamp-2'}`}>
            {neighbor.title}
          </p>
          <div className="flex items-center gap-2 mt-1.5 flex-wrap">
            <span className="text-xs text-ink-light flex items-center gap-0.5">
              <Heart className="w-3 h-3 inline" /> {neighbor.likeRate}%
            </span>
            <span className="text-xs text-ink-light flex items-center gap-0.5">
              <Eye className="w-3 h-3 inline" /> {formatViewCount(neighbor.viewCount)}
            </span>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${matchColor}`}>
              {neighbor.similarityScore}% match
            </span>
          </div>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-ink-light flex-shrink-0 mt-1 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
        />
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pt-3 mt-3 border-t border-ink/10 text-sm">
              <p className="text-ink-light">{neighbor.creatorHandle}</p>
              <div className="flex items-center gap-4 mt-2 text-xs text-ink-light">
                <span>Like rate: <span className="font-mono font-medium text-ink">{neighbor.likeRate}%</span></span>
                <span>Views: <span className="font-mono font-medium text-ink">{formatViewCount(neighbor.viewCount)}</span></span>
                <span>Similarity: <span className="font-mono font-medium text-ink">{neighbor.similarityScore}%</span></span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
