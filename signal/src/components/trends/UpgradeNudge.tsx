import { useNavigate } from 'react-router-dom';
import { Sparkles, Lock } from 'lucide-react';

export function UpgradeNudge() {
  const navigate = useNavigate();

  return (
    <div className="relative overflow-hidden rounded-xl">
      {/* Blurred teaser content behind */}
      <div className="pointer-events-none select-none blur-sm px-4 py-3 text-sm text-ink-light">
        <p>Unlock detailed trend insights, example reels, and data-driven recommendations...</p>
      </div>
      {/* Overlay with CTA */}
      <div className="absolute inset-0 flex items-center justify-center backdrop-blur-sm bg-card/60 rounded-xl">
        <button
          type="button"
          onClick={() => navigate('/#pricing')}
          className="inline-flex items-center gap-1.5 rounded-full bg-lilac/20 px-4 py-2 text-sm font-medium text-lilac-dark transition-colors hover:bg-lilac/30 cursor-pointer shadow-sm"
        >
          <Lock className="h-3.5 w-3.5" />
          <Sparkles className="h-4 w-4" />
          <span>Unlock with Pro</span>
        </button>
      </div>
    </div>
  );
}
