import { useState, useMemo } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpDown, Clapperboard } from 'lucide-react';
import { cn } from '@/lib/utils';
import { PercentileBadge } from '@/src/components/shared/PercentileBadge';
import { mockAnalysesHistory } from '@/src/data/mockDashboardData';
import type { DashboardAnalysis } from '@/src/data/mockDashboardData';

type FilterValue = 'all' | 'winning' | 'average' | 'needs-work';
type SortValue = 'newest' | 'oldest' | 'best' | 'worst';

const filters: readonly { readonly value: FilterValue; readonly label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'winning', label: 'Winning (>75th)' },
  { value: 'average', label: 'Average (25-75th)' },
  { value: 'needs-work', label: 'Needs Work (<25th)' },
];

const sortOptions: readonly { readonly value: SortValue; readonly label: string }[] = [
  { value: 'newest', label: 'Newest' },
  { value: 'oldest', label: 'Oldest' },
  { value: 'best', label: 'Best Score' },
  { value: 'worst', label: 'Worst Score' },
];

function getFilterCategory(percentile: number): FilterValue {
  if (percentile > 75) return 'winning';
  if (percentile >= 25) return 'average';
  return 'needs-work';
}

function filterAnalyses(
  analyses: readonly DashboardAnalysis[],
  filter: FilterValue
): readonly DashboardAnalysis[] {
  if (filter === 'all') return analyses;
  return analyses.filter((a) => getFilterCategory(a.percentile) === filter);
}

function sortAnalyses(
  analyses: readonly DashboardAnalysis[],
  sort: SortValue
): readonly DashboardAnalysis[] {
  const sorted = [...analyses];
  switch (sort) {
    case 'newest':
      return sorted;
    case 'oldest':
      return sorted.reverse();
    case 'best':
      return sorted.sort((a, b) => b.percentile - a.percentile);
    case 'worst':
      return sorted.sort((a, b) => a.percentile - b.percentile);
    default:
      return sorted;
  }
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
      <PercentileBadge percentile={analysis.percentile} size="md" />
    </div>
  );
}

function EmptyState({ hasFilter }: { readonly hasFilter: boolean }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <Clapperboard className="w-10 h-10 text-ink-light mb-4" />
      <h3 className="text-lg font-semibold text-ink mb-2">
        {hasFilter ? 'No matching analyses' : 'No analyses yet...'}
      </h3>
      <p className="text-sm text-ink-light mb-6 max-w-sm">
        {hasFilter
          ? 'Try adjusting your filter to see more results.'
          : 'Start analyzing your reels to see how they compare against top performers in your niche.'}
      </p>
      {!hasFilter && (
        <Link
          to="/analyze"
          className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-warm-bg font-semibold rounded-full hover:bg-ink/90 transition-transform hover:scale-105 active:scale-95 text-sm"
        >
          Analyze Your First Reel
        </Link>
      )}
    </div>
  );
}

export function AnalysesTab() {
  const [activeFilter, setActiveFilter] = useState<FilterValue>('all');
  const [activeSort, setActiveSort] = useState<SortValue>('newest');

  const results = useMemo(() => {
    const filtered = filterAnalyses(mockAnalysesHistory, activeFilter);
    return sortAnalyses(filtered, activeSort);
  }, [activeFilter, activeSort]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-4"
    >
      <h1 className="text-2xl font-heading font-bold tracking-tight">My Analyses</h1>

      {/* Filters + Sort */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-3">
        <div className="flex flex-wrap gap-2 flex-1">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              onClick={() => setActiveFilter(filter.value)}
              className={cn(
                'px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer',
                activeFilter === filter.value
                  ? 'bg-ink text-warm-bg'
                  : 'bg-card border border-ink/10 text-ink-light hover:border-ink/30'
              )}
            >
              {filter.label}
            </button>
          ))}
        </div>

        <div className="relative shrink-0">
          <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-light pointer-events-none" />
          <select
            value={activeSort}
            onChange={(e) => setActiveSort(e.target.value as SortValue)}
            aria-label="Sort analyses"
            className="appearance-none pl-9 pr-8 py-2 rounded-full text-sm font-medium border border-ink/15 text-ink-light bg-transparent hover:border-ink/30 transition-colors cursor-pointer focus:outline-none"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* List */}
      {results.length === 0 ? (
        <EmptyState hasFilter={activeFilter !== 'all'} />
      ) : (
        <div className="flex flex-col gap-3">
          {results.map((analysis) => (
            <AnalysisRow key={analysis.id} analysis={analysis} />
          ))}
        </div>
      )}
    </motion.div>
  );
}
