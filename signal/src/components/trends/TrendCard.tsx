import { motion } from 'motion/react';
import { Flame, TrendingUp, Clock, Sparkles, Minus } from 'lucide-react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { NicheBadge } from '@/src/components/shared/NicheBadge';
import { useUser } from '@/src/contexts/UserContext';
import { UpgradeNudge } from './UpgradeNudge';
import type { TrendCard as TrendCardType, TrendStatus, TrendFreshness } from '@/src/types/Trend';

interface TrendCardProps {
  readonly trend: TrendCardType;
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

export function TrendCardComponent({ trend, onSelect }: TrendCardProps) {
  const { isPro } = useUser();
  const { label, color, icon: StatusIcon } = statusConfig[trend.status];

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group cursor-pointer rounded-2xl border border-ink/10 bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
      onClick={() => onSelect(trend.id)}
    >
      <div className="flex items-center justify-between gap-2">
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

      <h3 className="mt-3 line-clamp-2 text-base font-bold text-ink">
        {trend.title}
      </h3>

      <div className="mt-2">
        <NicheBadge niche={trend.niche} />
      </div>

      <p className="mt-3 text-sm text-ink-light">{trend.dataInsight}</p>

      <div className="mt-4 flex gap-2">
        {trend.exampleReels.slice(0, 4).map((reel) => (
          <div
            key={reel.id}
            className="relative aspect-[4/3] flex-1 overflow-hidden rounded-lg"
          >
            <img
              src={reel.thumbnailUrl}
              alt=""
              className={cn(
                'h-full w-full object-cover',
                !isPro && 'blur-sm'
              )}
            />
            {!isPro && (
              <div className="absolute inset-0 bg-ink/10" />
            )}
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-between">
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
        <Link
          to="/analyze"
          onClick={(e) => e.stopPropagation()}
          className="text-xs font-medium text-lilac-dark hover:text-lilac-hover transition-colors cursor-pointer"
        >
          Try this trend &rarr;
        </Link>
      </div>
    </motion.div>
  );
}
