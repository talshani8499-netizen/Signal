import { motion } from 'motion/react';
import { Flame, TrendingUp, Clock, Sparkles, Minus, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NicheBadge } from '@/src/components/shared/NicheBadge';
import { useUser } from '@/src/contexts/UserContext';
import { UpgradeNudge } from './UpgradeNudge';
import type { TrendCard, TrendStatus, TrendFreshness } from '@/src/types/Trend';

interface SpotlightCardProps {
  readonly trend: TrendCard;
  readonly onSelect: (id: string) => void;
}

const statusConfig: Record<TrendStatus, { label: string; color: string; icon: typeof Flame }> = {
  hot: { label: 'Hot', color: 'bg-red/10 text-red', icon: Flame },
  rising: { label: 'Rising', color: 'bg-green/10 text-green-dark', icon: TrendingUp },
  new: { label: 'New', color: 'bg-blue/10 text-blue-dark', icon: Sparkles },
  fading: { label: 'Declining', color: 'bg-amber/10 text-amber-dark', icon: Minus },
};

const freshnessLabels: Record<TrendFreshness, string> = {
  'new-today': 'Updated today',
  current: 'Updated 2h ago',
  active: 'Updated 6h ago',
};

export function SpotlightCard({ trend, onSelect }: SpotlightCardProps) {
  const { isPro } = useUser();
  const { label, color, icon: StatusIcon } = statusConfig[trend.status];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -4 }}
      style={{ boxShadow: '0 4px 24px rgba(0, 0, 0, 0.06)' }}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-lilac/30 bg-gradient-to-br from-lilac/20 via-card to-lilac/10 p-6 transition-shadow hover:shadow-lg md:p-8"
      onClick={() => onSelect(trend.id)}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-lilac-dark/10 px-3 py-1 text-xs font-semibold text-lilac-dark">
          <Star className="h-3.5 w-3.5" />
          Featured Trend
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold',
            color
          )}
        >
          <StatusIcon className="h-3 w-3" />
          {label}
        </span>
        <span className="inline-flex items-center gap-1 text-xs text-ink-light">
          <Clock className="h-3 w-3" />
          {freshnessLabels[trend.freshness]}
        </span>
      </div>

      <h2 className="mt-4 text-xl font-heading font-bold text-ink md:text-2xl">
        {trend.title}
      </h2>

      <div className="mt-3">
        <NicheBadge niche={trend.niche} />
      </div>

      <p className="mt-4 text-base text-ink-light">{trend.dataInsight}</p>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {trend.exampleReels.slice(0, 4).map((reel) => (
          <div
            key={reel.id}
            className="relative aspect-[4/3] overflow-hidden rounded-xl"
          >
            <img
              src={reel.thumbnailUrl}
              alt=""
              className={cn(
                'h-full w-full object-cover transition-transform group-hover:scale-105',
                !isPro && 'blur-sm'
              )}
            />
            {!isPro && (
              <div className="absolute inset-0 bg-ink/10" />
            )}
            {isPro && (
              <div className="absolute bottom-1.5 left-1.5 rounded-full bg-ink/60 px-2 py-0.5 text-xs font-medium text-white">
                {reel.viewCount >= 1000
                  ? `${(reel.viewCount / 1000).toFixed(0)}K`
                  : reel.viewCount}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-6">
        {isPro ? (
          <button
            type="button"
            className="cursor-pointer rounded-full bg-lilac-dark px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-lilac-dark/90"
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
