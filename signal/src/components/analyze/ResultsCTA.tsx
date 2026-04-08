import { useNavigate } from 'react-router-dom';
import { BarChart3, Clapperboard, Lock, ArrowRight } from 'lucide-react';
import { useUser } from '@/src/contexts/UserContext';

export function ResultsCTA() {
  const { isPro, freeAnalysesRemaining } = useUser();
  const navigate = useNavigate();

  const hasAnalysesLeft = freeAnalysesRemaining > 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* Card 1: Analyze Another or Go Pro */}
      <div className="bg-card rounded-2xl p-6 border border-ink/10">
        {isPro ? (
          <>
            <p className="text-lg font-bold text-ink mb-1">
              <BarChart3 className="w-5 h-5 inline mr-1" /> Analyze Another Reel
            </p>
            <p className="text-sm text-ink-light mb-4">
              Run unlimited analyses with your Pro plan.
            </p>
            <button
              onClick={() => navigate('/analyze')}
              className="w-full bg-ink text-warm-bg rounded-full py-3 font-semibold hover:bg-ink/90 transition-colors text-sm"
            >
              Analyze Another Reel <ArrowRight className="w-4 h-4 inline ml-1" />
            </button>
          </>
        ) : hasAnalysesLeft ? (
          <>
            <p className="text-lg font-bold text-ink mb-1">
              <BarChart3 className="w-5 h-5 inline mr-1" /> Analyze Another Reel
            </p>
            <p className="text-sm text-ink-light mb-4">
              You have {freeAnalysesRemaining} free{' '}
              {freeAnalysesRemaining === 1 ? 'analysis' : 'analyses'} left.
            </p>
            <button
              onClick={() => navigate('/analyze')}
              className="w-full bg-ink text-warm-bg rounded-full py-3 font-semibold hover:bg-ink/90 transition-colors text-sm"
            >
              Analyze Another Reel <ArrowRight className="w-4 h-4 inline ml-1" />
            </button>
          </>
        ) : (
          <>
            <p className="text-lg font-bold text-ink mb-1">
              <BarChart3 className="w-5 h-5 inline mr-1" /> Go Pro for Unlimited Analyses
            </p>
            <p className="text-sm text-ink-light mb-4">
              You&apos;ve used all your free analyses. Upgrade to keep going.
            </p>
            <button
              onClick={() => navigate('/#pricing')}
              className="w-full bg-ink text-warm-bg rounded-full py-3 font-semibold hover:bg-ink/90 transition-colors text-sm"
            >
              Start Pro — $9.99/month <ArrowRight className="w-4 h-4 inline ml-1" />
            </button>
          </>
        )}
      </div>

      {/* Card 2: Build Next Reel / Ideas */}
      <div className="bg-card rounded-2xl p-6 border border-ink/10">
        {isPro ? (
          <>
            <p className="text-lg font-bold text-ink mb-1">
              <Clapperboard className="w-5 h-5 inline mr-1" /> Build a New Video Idea
            </p>
            <p className="text-sm text-ink-light mb-4">
              We&apos;ll generate video ideas based on what&apos;s winning in your niche.
            </p>
            <button
              onClick={() => navigate('/ideas')}
              className="w-full bg-ink text-warm-bg rounded-full py-3 font-semibold hover:bg-ink/90 transition-colors text-sm"
            >
              Build My Next Reel <ArrowRight className="w-4 h-4 inline ml-1" />
            </button>
          </>
        ) : (
          <>
            <p className="text-lg font-bold text-ink mb-1">
              <Clapperboard className="w-5 h-5 inline mr-1" /> Get Your Next Winning Script
            </p>
            <p className="text-sm text-ink-light mb-4">
              We&apos;ll generate video ideas based on what&apos;s working in your niche
              right now.
            </p>
            <button
              onClick={() => navigate('/ideas')}
              className="w-full bg-ink text-warm-bg rounded-full py-3 font-semibold hover:bg-ink/90 transition-colors text-sm"
            >
              Build My Next Reel <ArrowRight className="w-4 h-4 inline ml-1" />
            </button>
            <p className="text-xs text-ink-light text-center mt-2">
              <Lock className="w-3 h-3 inline mr-0.5" /> Pro — $9.99/month
            </p>
          </>
        )}
      </div>
    </div>
  );
}
