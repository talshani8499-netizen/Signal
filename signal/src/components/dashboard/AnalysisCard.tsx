import { Link } from 'react-router-dom';
import { PercentileBadge } from '@/src/components/shared/PercentileBadge';
import type { DashboardAnalysis } from '@/src/data/mockDashboardData';

interface AnalysisCardProps {
  readonly analysis: DashboardAnalysis;
}

export function AnalysisCard({ analysis }: AnalysisCardProps) {
  const { id, title, niche, percentile, date, thumbnailUrl } = analysis;

  return (
    <Link to={`/analyze?id=${id}`} className="bg-card rounded-xl border border-ink/10 shadow-sm overflow-hidden flex flex-col group hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden">
        <img
          src={thumbnailUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-2 right-2">
          <PercentileBadge percentile={percentile} size="sm" />
        </div>
      </div>
      <div className="p-2.5 flex flex-col flex-1">
        <h3 className="text-xs font-semibold text-ink line-clamp-2 mb-1">{title}</h3>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xs text-ink-light capitalize">{niche}</span>
          <span className="text-xs text-ink-light">{date}</span>
        </div>
      </div>
    </Link>
  );
}
