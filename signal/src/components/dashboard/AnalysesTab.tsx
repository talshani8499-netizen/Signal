import { useState } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { PercentileBadge } from '@/src/components/shared/PercentileBadge';
import { mockRecentAnalyses } from '@/src/data/mockDashboardData';
import type { DashboardAnalysis } from '@/src/data/mockDashboardData';

type FilterValue = 'all' | 'winning' | 'average' | 'needs-work';

const filters: readonly { readonly value: FilterValue; readonly label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'winning', label: 'Winning (Top 20%)' },
  { value: 'average', label: 'Average' },
  { value: 'needs-work', label: 'Needs Work' },
];

function getFilterCategory(percentile: number): FilterValue {
  if (percentile >= 80) return 'winning';
  if (percentile >= 40) return 'average';
  return 'needs-work';
}

function filterAnalyses(
  analyses: readonly DashboardAnalysis[],
  filter: FilterValue
): readonly DashboardAnalysis[] {
  if (filter === 'all') return analyses;
  return analyses.filter((a) => getFilterCategory(a.percentile) === filter);
}

function AnalysisRow({ analysis }: { readonly analysis: DashboardAnalysis }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-card rounded-2xl border border-ink/10 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
      <img
        src={analysis.thumbnailUrl}
        alt={analysis.title}
        className="w-14 h-14 rounded-xl object-cover shrink-0"
        referrerPolicy="no-referrer"
      />
      <div className="min-w-0 flex-1">
        <h3 className="text-sm font-semibold text-ink truncate">{analysis.title}</h3>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-ink-light capitalize">{analysis.niche}</span>
          <span className="text-ink-light/30">{'\u00B7'}</span>
          <span className="text-xs text-ink-light">{analysis.date}</span>
        </div>
      </div>
      <PercentileBadge percentile={analysis.percentile} size="sm" />
    </div>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <span className="text-4xl mb-4">{'\u{1F3AC}'}</span>
      <h3 className="text-lg font-semibold text-ink mb-2">No analyses yet...</h3>
      <p className="text-sm text-ink-light mb-6 max-w-sm">
        Start analyzing your reels to see how they compare against top performers in your niche.
      </p>
      <Link
        to="/analyze"
        className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-warm-bg font-semibold rounded-full hover:bg-ink/90 transition-transform hover:scale-105 active:scale-95 text-sm"
      >
        Analyze Your First Reel
      </Link>
    </div>
  );
}

export function AnalysesTab() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const filtered = filterAnalyses(mockRecentAnalyses, activeFilter);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-4"
    >
      <h1 className="text-2xl font-serif font-bold tracking-tight">My Analyses</h1>

      {/* Filters */}
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            type="button"
            onClick={() => setActiveFilter(filter.value)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium transition-colors',
              activeFilter === filter.value
                ? 'bg-lilac text-lilac-dark'
                : 'border border-ink/15 text-ink-light hover:border-ink/30'
            )}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="flex flex-col gap-3">
          {filtered.map((analysis) => (
            <AnalysisRow key={analysis.id} analysis={analysis} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
