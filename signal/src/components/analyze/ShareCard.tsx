import { Activity, Trophy } from 'lucide-react';
import type { VerdictType } from '@/src/types';

interface ShareCardProps {
  readonly percentile: number;
  readonly niche: string;
  readonly verdict: VerdictType;
}

const nicheLabels: Record<string, string> = {
  ecommerce: 'E-commerce',
  fitness: 'Fitness',
  beauty: 'Beauty',
  food: 'Food',
  'real-estate': 'Real Estate',
};

function getVerdictText(verdict: VerdictType): string {
  switch (verdict) {
    case 'winner':
      return 'Winner DNA detected';
    case 'solid':
      return 'Solid performer';
    case 'needs-work':
      return 'Needs some work';
    case 'flop':
      return 'Underperforming';
  }
}

export function ShareCard({ percentile, niche, verdict }: ShareCardProps) {
  const nicheLabel = nicheLabels[niche] ?? niche;
  const displayPercentile = 100 - percentile;

  const handleShare = () => {
    console.log('[Share] Result shared:', { percentile, niche, verdict });
  };

  return (
    <div className="text-center">
      <p className="text-sm text-ink-light mb-3">
        Your reel hit top {displayPercentile}% <Trophy className="w-4 h-4 inline mx-0.5" /> — share your result
      </p>

      {/* Branded preview card */}
      <div className="inline-block bg-card rounded-xl border border-ink/10 shadow-sm px-6 py-4 mb-3">
        <div className="flex items-center gap-2 justify-center mb-2">
          <div className="w-5 h-5 rounded-md bg-ink flex items-center justify-center text-warm-bg">
            <Activity className="w-3 h-3" />
          </div>
          <span className="font-serif font-semibold text-sm tracking-tight">Signal</span>
        </div>
        <p className="text-xs text-ink-light mb-1">{nicheLabel}</p>
        <p className="text-2xl font-bold font-mono text-ink">Top {displayPercentile}%</p>
        <p className="text-xs text-ink-light">{getVerdictText(verdict)}</p>
      </div>

      <div>
        <button
          onClick={handleShare}
          className="text-sm font-medium text-ink-light hover:text-ink transition-colors px-4 py-2 rounded-full border border-ink/10 hover:border-ink/20"
        >
          Share Result
        </button>
      </div>
    </div>
  );
}
