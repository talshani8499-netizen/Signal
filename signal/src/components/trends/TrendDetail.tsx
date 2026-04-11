import { motion, AnimatePresence } from 'motion/react';
import { X, Share2, TrendingUp, BarChart3, Play, Lightbulb, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { NicheBadge } from '@/src/components/shared/NicheBadge';
import { useUser } from '@/src/contexts/UserContext';
import { UpgradeNudge } from './UpgradeNudge';
import type { TrendDetail as TrendDetailType } from '@/src/types/Trend';

interface TrendDetailProps {
  readonly trend: TrendDetailType | null;
  readonly onClose: () => void;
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

export function TrendDetailView({ trend, onClose }: TrendDetailProps) {
  const { isPro } = useUser();

  if (!trend) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-label="Trend detail"
        className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-ink/40 p-4 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 40, scale: 0.97 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className="relative my-8 w-full max-w-2xl rounded-2xl border border-ink/10 bg-card p-6 shadow-xl md:p-8"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between">
            <NicheBadge niche={trend.niche} />
            <div className="flex items-center gap-2">
              <button
                type="button"
                className="cursor-pointer rounded-full p-2 text-ink-light transition-colors hover:bg-ink/5 hover:text-ink"
                aria-label="Share trend"
              >
                <Share2 className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full p-2 text-ink-light transition-colors hover:bg-ink/5 hover:text-ink"
                aria-label="Close detail view"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          <h2 className="mt-4 text-xl font-heading font-bold text-ink md:text-2xl">
            {trend.title}
          </h2>

          {/* Why It's Trending */}
          <section className="mt-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-green-dark" />
              <h3 className="text-base font-heading font-bold text-ink">Why It's Trending</h3>
            </div>
            <p className={cn(
              'mt-2 text-sm leading-relaxed text-ink-light',
              !isPro && 'blur-sm select-none'
            )}>
              {trend.whyItWorks}
            </p>
          </section>

          {/* Data & Statistics */}
          <section className="mt-6">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-blue-dark" />
              <h3 className="text-base font-heading font-bold text-ink">Data & Statistics</h3>
            </div>
            <ul className="mt-3 space-y-2">
              {trend.dataPoints.map((point) => (
                <li
                  key={point}
                  className={cn(
                    'flex items-start gap-2 text-sm text-ink-light',
                    !isPro && 'blur-sm select-none'
                  )}
                >
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-lilac-dark" />
                  {point}
                </li>
              ))}
            </ul>
          </section>

          {/* Example Reels */}
          <section className="mt-6">
            <div className="flex items-center gap-2">
              <Play className="h-5 w-5 text-lilac-dark" />
              <h3 className="text-base font-heading font-bold text-ink">Example Reels</h3>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {trend.topExamples.map((example) => (
                <div
                  key={example.reel.id}
                  className="overflow-hidden rounded-xl border border-ink/10"
                >
                  <div className="relative aspect-[4/3]">
                    <img
                      src={example.reel.thumbnailUrl}
                      alt=""
                      className={cn(
                        'h-full w-full object-cover',
                        !isPro && 'blur-sm'
                      )}
                    />
                    {isPro && (
                      <div className="absolute bottom-1.5 left-1.5 rounded-full bg-ink/60 px-2 py-0.5 text-xs font-medium text-white">
                        {formatViewCount(example.reel.viewCount)}
                      </div>
                    )}
                  </div>
                  {isPro && (
                    <div className="p-2">
                      <p className="text-xs text-ink-light">{example.description}</p>
                      <p className="mt-0.5 text-xs text-ink-light/60">{example.duration}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* How to Use This */}
          <section className="mt-6">
            <div className="flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-amber-dark" />
              <h3 className="text-base font-heading font-bold text-ink">How to Use This</h3>
            </div>
            <ol className="mt-3 space-y-2">
              {trend.howToUse.map((step, index) => (
                <li
                  key={step}
                  className={cn(
                    'flex items-start gap-3 text-sm text-ink-light',
                    !isPro && 'blur-sm select-none'
                  )}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lilac-dark text-xs font-bold text-white shadow-sm">
                    {index + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          {/* CTA */}
          <div className="mt-8">
            {isPro ? (
              <a
                href="/ideas"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-lilac-dark px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-lilac-dark/90"
              >
                Create a Reel with This Trend
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : (
              <UpgradeNudge />
            )}
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
