import { ArrowRight } from 'lucide-react';
import { PercentileBadge } from '@/src/components/shared/PercentileBadge';
import type { DashboardAnalysis } from '@/src/data/mockDashboardData';

interface AnalysisCardProps {
  readonly analysis: DashboardAnalysis;
}

export function AnalysisCard({ analysis }: AnalysisCardProps) {
  const { title, niche, percentile, date, thumbnailUrl } = analysis;

  return (
    <div className="bg-card rounded-2xl border border-ink/10 shadow-sm overflow-hidden flex flex-col min-w-[220px] sm:min-w-[240px] group hover:-translate-y-0.5 hover:shadow-md transition-all duration-200 cursor-pointer">
      <div className="relative h-32 overflow-hidden">
        <img
          src={thumbnailUrl}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-2 right-2">
          <PercentileBadge percentile={percentile} size="sm" />
        </div>
      </div>
      <div className="p-4 flex flex-col flex-1">
        <h3 className="text-sm font-semibold text-ink line-clamp-2 mb-1">{title}</h3>
        <div className="flex items-center justify-between mt-auto pt-2">
          <span className="text-xs text-ink-light capitalize">{niche}</span>
          <span className="text-xs text-ink-light">{date}</span>
        </div>
        <span className="text-xs font-medium text-lilac-dark mt-2 inline-flex items-center gap-1">
          View Results <ArrowRight className="w-3 h-3" />
        </span>
      </div>
    </div>
  );
}
