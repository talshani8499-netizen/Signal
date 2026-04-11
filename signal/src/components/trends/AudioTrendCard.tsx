import { motion } from 'motion/react';
import { Music, TrendingUp, TrendingDown, ArrowUp, Minus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/src/contexts/UserContext';
import { UpgradeNudge } from './UpgradeNudge';
import type { TrendCard, TrendStatus } from '@/src/types/Trend';

interface AudioTrendCardProps {
  readonly trend: TrendCard;
  readonly onSelect: (id: string) => void;
}

const directionConfig: Record<TrendStatus, { icon: typeof TrendingUp; color: string }> = {
  hot: { icon: ArrowUp, color: 'text-red' },
  rising: { icon: TrendingUp, color: 'text-green-dark' },
  new: { icon: ArrowUp, color: 'text-blue-dark' },
  fading: { icon: TrendingDown, color: 'text-amber-dark' },
};

function extractUsageCount(insight: string): string {
  const match = insight.match(/([\d.]+K?\s*reels)/i);
  return match ? match[1] : 'Trending';
}

export function AudioTrendCard({ trend, onSelect }: AudioTrendCardProps) {
  const { isPro } = useUser();
  const { icon: DirectionIcon, color: directionColor } = directionConfig[trend.status];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group cursor-pointer rounded-2xl border border-ink/10 bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
      onClick={() => onSelect(trend.id)}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-lilac/30">
          <Music className="h-6 w-6 text-lilac-dark" />
        </div>

        <div className="min-w-0 flex-1">
          <h3 className="line-clamp-2 text-sm font-bold text-ink">
            {trend.title}
          </h3>

          <div className="mt-2 flex items-center gap-3">
            <span className="text-xs text-ink-light">
              Used in {extractUsageCount(trend.dataInsight)} this week
            </span>
            <span className={cn('inline-flex items-center gap-0.5', directionColor)}>
              <DirectionIcon className="h-3.5 w-3.5" />
            </span>
          </div>

          <p className={cn(
            'mt-2 text-xs text-ink-light',
            !isPro && 'blur-sm select-none'
          )}>
            {trend.dataInsight}
          </p>
        </div>
      </div>

      <div className="mt-4">
        {isPro ? (
          <button
            type="button"
            className="cursor-pointer rounded-full bg-lilac px-4 py-2 text-sm font-semibold text-lilac-dark transition-colors hover:bg-lilac-hover"
          >
            {trend.ctaLabel}
          </button>
        ) : (
          <UpgradeNudge />
        )}
      </div>
    </motion.div>
  );
}
