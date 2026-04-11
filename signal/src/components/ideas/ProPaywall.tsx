import { motion } from 'motion/react';
import { Lock, Sparkles, TrendingUp, FileText, Zap, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProPaywallProps {
  readonly onGoBack: () => void;
}

const FEATURES = [
  { icon: Sparkles, text: 'AI-generated video ideas tailored to your niche' },
  { icon: TrendingUp, text: 'Data-backed trending topic suggestions' },
  { icon: FileText, text: 'Full script outlines and hook suggestions' },
  { icon: Target, text: 'Competitor positioning and unique angles' },
  { icon: Zap, text: 'Unlimited idea generation and kanban management' },
] as const;

export function ProPaywall({ onGoBack }: ProPaywallProps) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      className="relative flex min-h-[80vh] items-center justify-center px-4"
    >
      {/* Blurred preview content behind the paywall */}
      <div className="pointer-events-none absolute inset-0 flex items-start justify-center overflow-hidden select-none blur-sm opacity-40 pt-16">
        <div className="flex gap-4 px-8 w-full max-w-5xl">
          {['New Ideas', 'Draft', 'Approved', 'In Production'].map((col) => (
            <div key={col} className="flex-1 rounded-2xl bg-card/80 p-3">
              <div className="mb-3 text-sm font-semibold text-ink-light">{col}</div>
              {[1, 2, 3].map((i) => (
                <div key={i} className="mb-2 rounded-xl bg-warm-bg p-4 h-24" />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Overlay card */}
      <div className="relative z-10 w-full max-w-md rounded-2xl border border-ink/10 bg-card/95 p-8 text-center shadow-xl backdrop-blur-sm">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-lilac/30">
          <Lock className="h-8 w-8 text-lilac-dark" />
        </div>

        <h2 className="mb-2 font-heading text-2xl font-bold text-ink">
          Reel Blueprints is a Pro Feature
        </h2>
        <p className="mb-8 text-sm text-ink-light">
          Upgrade to unlock AI-powered video idea generation and the full kanban
          board experience.
        </p>

        <div className="mb-8 space-y-3 text-left">
          {FEATURES.map(({ icon: Icon, text }) => (
            <div key={text} className="flex items-center gap-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lilac/20">
                <Icon className="h-4 w-4 text-lilac-dark" />
              </div>
              <span className="text-sm text-ink">{text}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => navigate('/#pricing')}
          style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}
          className="w-full cursor-pointer rounded-xl px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-90"
        >
          Upgrade to Pro
        </button>

        <p className="mt-3 text-xs text-ink-light/70">
          One brand deal pays for 3 years of Signal Pro
        </p>

        <button
          type="button"
          onClick={onGoBack}
          className="mt-4 cursor-pointer text-sm text-ink-light underline underline-offset-2 transition-colors hover:text-ink"
        >
          Go back
        </button>
      </div>
    </motion.div>
  );
}
