import { useNavigate } from 'react-router-dom';
import { BarChart3, Clapperboard, Lock, ArrowRight, Sparkles } from 'lucide-react';
import { useUser } from '@/src/contexts/UserContext';
import type { VerdictType } from '@/src/types';

interface ResultsCTAProps {
  readonly verdict?: VerdictType;
}

export function ResultsCTA({ verdict }: ResultsCTAProps) {
  const { isPro, freeAnalysesRemaining } = useUser();
  const navigate = useNavigate();

  const hasAnalysesLeft = freeAnalysesRemaining > 0;
  const isPerformingWell = verdict === 'winner' || verdict === 'solid';

  return (
    <div className="space-y-4">
      {/* Contextual "What to do next" */}
      {verdict && (
        <div className="flex items-center gap-2 text-sm font-medium text-ink">
          <Sparkles className="w-4 h-4 text-lilac-dark" />
          {isPerformingWell
            ? 'Build a Blueprint from this winning formula \u2192'
            : 'See what\u2019s trending in your niche \u2192'}
        </div>
      )}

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
            <div
              className="rounded-2xl border-2 border-lilac-dark/30 p-0.5"
              style={{ boxShadow: '0 0 30px rgba(168, 85, 247, 0.06)' }}
            >
              <div className="p-5">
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
              </div>
            </div>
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
    </div>
  );
}
