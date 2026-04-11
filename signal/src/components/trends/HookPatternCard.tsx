import { motion } from 'motion/react';
import { Clock, Zap, BarChart3 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useUser } from '@/src/contexts/UserContext';
import { UpgradeNudge } from './UpgradeNudge';
import type { TrendCard } from '@/src/types/Trend';

interface HookPatternCardProps {
  readonly trend: TrendCard;
  readonly onSelect: (id: string) => void;
}

function extractTiming(title: string): string | null {
  const match = title.match(/(\d+:\d+[-–]\d+:\d+|\d+:\d+)/);
  return match ? match[1] : null;
}

export function HookPatternCard({ trend, onSelect }: HookPatternCardProps) {
  const { isPro } = useUser();
  const timing = extractTiming(trend.title);

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group cursor-pointer rounded-2xl border border-ink/10 bg-card p-5 shadow-sm transition-shadow hover:shadow-md"
      onClick={() => onSelect(trend.id)}
    >
      <div className="flex items-center gap-2">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber/20">
          <Zap className="h-4 w-4 text-amber-dark" />
        </div>
        <span className="text-xs font-semibold uppercase tracking-wide text-amber-dark">
          Hook Pattern
        </span>
      </div>

      <h3 className="mt-3 line-clamp-2 text-base font-bold text-ink">
        {trend.title}
      </h3>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {timing && (
          <span className="inline-flex items-center gap-1 rounded-full bg-ink/5 px-2.5 py-1 text-xs font-medium text-ink-light">
            <Clock className="h-3 w-3" />
            {timing}
          </span>
        )}
        <span className="inline-flex items-center gap-1 rounded-full bg-ink/5 px-2.5 py-1 text-xs font-medium text-ink-light">
          <BarChart3 className="h-3 w-3" />
          {trend.exampleReels.length * 50}+ examples
        </span>
      </div>

      <p className={cn(
        'mt-3 text-sm text-ink-light',
        !isPro && 'blur-sm select-none'
      )}>
        {trend.dataInsight}
      </p>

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
