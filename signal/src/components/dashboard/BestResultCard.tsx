import { Trophy } from 'lucide-react';
import { mockRecentAnalyses } from '@/src/data/mockDashboardData';
import { PercentileBadge } from '@/src/components/shared/PercentileBadge';

export function BestResultCard() {
  const best = mockRecentAnalyses.reduce((prev, curr) =>
    curr.percentile > prev.percentile ? curr : prev
  );

  return (
    <div
      className="bg-card rounded-xl border shadow-sm p-3 flex flex-col h-full"
      style={{
        borderColor: 'rgba(16, 185, 129, 0.3)',
        boxShadow: '0 0 20px rgba(16, 185, 129, 0.08)',
      }}
    >
      <h3 className="text-xs font-semibold text-ink mb-2 flex items-center gap-1">
        <Trophy className="w-3.5 h-3.5 text-amber-dark" /> Your Best Result
      </h3>
      <div className="flex items-center gap-3 mb-2">
        <img
          src={best.thumbnailUrl}
          alt={best.title}
          className="w-12 h-12 rounded-lg object-cover shadow-sm"
          referrerPolicy="no-referrer"
        />
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink truncate">{best.title}</p>
          <div className="flex items-center gap-2 mt-1">
            <PercentileBadge percentile={best.percentile} size="sm" />
          </div>
        </div>
      </div>
      <span className="text-xs text-ink-light bg-ink/5 rounded-full px-2 py-0.5 w-fit mt-auto capitalize">
        {best.niche}
      </span>
    </div>
  );
}
