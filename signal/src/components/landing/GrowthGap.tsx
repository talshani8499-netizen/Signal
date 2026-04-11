import { motion } from 'motion/react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { useInView } from '@/src/hooks/useInView';

const GUESSING_STEPS = [
  'Post a reel',
  'Wait 48 hours',
  '127 views',
  'Change nothing',
  'Repeat',
] as const;

const SIGNAL_STEPS = [
  'Analyze your niche',
  'See top 18% patterns',
  'Apply 2 changes',
  'Post with confidence',
  '12K views',
] as const;

function StepFlow({
  steps,
  accent,
}: {
  readonly steps: readonly string[];
  readonly accent: 'muted' | 'green';
}) {
  const dotColor = accent === 'green' ? 'bg-green-dark' : 'bg-ink/20';
  const lineColor = accent === 'green' ? 'bg-green/40' : 'bg-ink/10';

  return (
    <div className="flex flex-col items-start gap-0">
      {steps.map((step, i) => (
        <div key={step} className="flex items-start gap-3">
          <div className="flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full ${dotColor} mt-1.5`} />
            {i < steps.length - 1 && (
              <div className={`w-0.5 h-6 ${lineColor}`} />
            )}
          </div>
          <span className="text-sm leading-relaxed">{step}</span>
        </div>
      ))}
    </div>
  );
}

export function GrowthGap() {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-4xl md:text-5xl font-bold text-center max-w-3xl mx-auto leading-tight"
        >
          Every flopped reel is a week of growth you'll never get back.
        </motion.h2>

        {/* Two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* LEFT — Guessing Game */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 0.6, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-card rounded-2xl border border-ink/10 shadow-sm p-8 space-y-6 grayscale"
          >
            <h3 className="font-heading text-xl font-semibold flex items-center gap-2">
              <TrendingDown className="w-6 h-6" /> The Guessing Game
            </h3>
            <StepFlow steps={GUESSING_STEPS} accent="muted" />
            <p className="text-sm text-ink-light">
              Most reels die under 500 views. Not because the content is bad
              &mdash; because creators can't see what's working in their niche.
            </p>
          </motion.div>

          {/* RIGHT — Signal Way */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="bg-card rounded-2xl border-2 border-green-dark/20 shadow-sm p-8 space-y-6"
          >
            <h3 className="font-heading text-xl font-semibold flex items-center gap-2">
              <TrendingUp className="w-6 h-6" /> The Signal Way
            </h3>
            <StepFlow steps={SIGNAL_STEPS} accent="green" />
            <p className="text-sm text-green-dark font-medium">
              Dramatically higher chance of breaking through &mdash; because you
              know exactly what winners in your niche are doing.
            </p>
          </motion.div>
        </div>

        {/* Connecting text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="text-center space-y-2"
        >
          <p className="text-lg font-semibold text-ink">
            This is the gap Signal closes.
          </p>
          <p className="text-ink-light">
            Here's how it works &mdash; in 30 seconds.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
