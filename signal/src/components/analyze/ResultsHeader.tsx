import { Share2 } from 'lucide-react';
import { SignalLogo } from '@/src/components/shared/SignalLogo';
import { useNavigate } from 'react-router-dom';
import { NicheBadge } from '@/src/components/shared/NicheBadge';
import { track } from '@/src/lib/analytics';
import type { NicheType } from '@/src/types/User';

interface ResultsHeaderProps {
  readonly niche: NicheType;
}

export function ResultsHeader({ niche }: ResultsHeaderProps) {
  const navigate = useNavigate();

  const handleShare = () => {
    track('results_share_click');
  };

  const handleNewAnalysis = () => {
    track('results_new_analysis');
    navigate('/analyze');
  };

  return (
    <div className="sticky top-0 z-40 bg-warm-bg/90 backdrop-blur-xl border-b border-ink/10 px-4 py-3">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <SignalLogo size="sm" />
          <span className="font-heading font-semibold text-lg tracking-tight">Signal</span>
        </div>

        {/* Center: Niche badge */}
        <div className="hidden sm:block">
          <NicheBadge niche={niche} />
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-3">
          <button
            onClick={handleShare}
            className="p-2 rounded-full hover:bg-ink/5 transition-colors"
            aria-label="Share results"
          >
            <Share2 className="w-4 h-4 text-ink-light" />
          </button>
          <button
            onClick={handleNewAnalysis}
            className="text-sm font-medium text-ink-light hover:text-ink transition-colors px-3 py-1.5 rounded-full border border-ink/10 hover:border-ink/20"
          >
            New Analysis
          </button>
        </div>
      </div>
    </div>
  );
}
