import { Trophy } from 'lucide-react';
import { SignalLogo } from '@/src/components/shared/SignalLogo';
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

function getVerdictEmoji(verdict: VerdictType): string {
  switch (verdict) {
    case 'winner':
      return '';
    case 'solid':
      return '';
    case 'needs-work':
      return '';
    case 'flop':
      return '';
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
      <h3 className="text-lg font-heading font-bold text-ink mb-4">Share your results</h3>

      {/* Branded screenshot card */}
      <div
        className="inline-block rounded-2xl px-8 py-8 mb-4 min-w-[280px] max-w-[340px] text-white"
        style={{ background: 'linear-gradient(135deg, #1A1A1A 0%, #2D1B4E 100%)' }}
      >
        {/* Signal brand */}
        <div className="flex items-center gap-2 justify-center mb-6">
          <SignalLogo size="sm" className="brightness-200" />
          <span className="font-heading font-bold text-lg tracking-tight text-white">Signal</span>
        </div>

        {/* Niche badge */}
        <div className="inline-block bg-white/10 text-white/80 text-xs font-medium px-3 py-1 rounded-full mb-4">
          {nicheLabel}
        </div>

        {/* Main stat */}
        <p className="text-3xl font-heading font-bold text-white mb-1">
          Top {displayPercentile}%
        </p>

        {/* Verdict */}
        <p className="text-base font-semibold text-white/90 mb-1">
          {getVerdictEmoji(verdict)} {getVerdictText(verdict)}
        </p>

        {/* Divider */}
        <div className="w-12 h-px bg-white/20 mx-auto my-4" />

        {/* Tagline */}
        <p className="text-xs text-white/50">Reel analysis powered by Signal</p>
      </div>

      <div>
        <button
          onClick={handleShare}
          className="text-sm font-medium text-ink-light hover:text-ink transition-colors px-4 py-2 rounded-full border border-ink/10 hover:border-ink/20"
        >
          <Trophy className="w-4 h-4 inline mr-1" /> Share Result
        </button>
      </div>
    </div>
  );
}
