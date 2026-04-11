import { motion } from 'motion/react';
import { TrendingDown, TrendingUp } from 'lucide-react';
import { AnimatedCounter } from '@/src/components/shared/AnimatedCounter';
import { useInView } from '@/src/hooks/useInView';

const STATS = [
  {
    display: null, // uses arrow icon instead
    arrow: true,
    label: 'Dramatically higher viral hit rate',
    detail:
      "Creators who understand what's working in their niche post smarter \u2014 and the algorithm rewards that.",
  },
  {
    value: 73,
    suffix: '%',
    label: 'Of winners share 3 specific patterns',
    detail:
      'Signal shows you exactly what those patterns are \u2014 so you can replicate them in your next reel.',
  },
  {
    value: 14000,
    suffix: '+',
    label: 'Reels analyzed across 5 niches',
    detail:
      'E-commerce, Fitness, Beauty, Food, Real Estate \u2014 with more launching every month.',
  },
] as const;

function ViralComparison() {
  return (
    <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-8 space-y-6 max-w-2xl mx-auto">
      {/* Blind posting */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-ink-light">Posting blind</p>
        <div className="flex items-center gap-2">
          <TrendingDown className="w-5 h-5 text-red" />
          <div className="flex-1 h-2 bg-ink/5 rounded-full overflow-hidden relative">
            <div className="absolute inset-y-0 left-0 w-full bg-gradient-to-r from-ink/10 via-ink/10 to-ink/10 rounded-full" />
            <div className="absolute top-0 left-[72%] w-1.5 h-2 bg-red rounded-full" />
          </div>
        </div>
        <p className="text-xs text-ink-light">
          Flat line with rare, random spikes
        </p>
      </div>

      {/* With Signal */}
      <div className="space-y-2">
        <p className="text-sm font-medium text-green-dark">With Signal</p>
        <div className="flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-green-dark" />
          <div className="flex-1 h-2 bg-green/10 rounded-full overflow-hidden relative">
            <div className="absolute inset-y-0 left-0 w-[85%] bg-gradient-to-r from-green/30 to-green rounded-full" />
            <div className="absolute top-0 left-[40%] w-1.5 h-2 bg-green-dark rounded-full" />
            <div className="absolute top-0 left-[60%] w-1.5 h-2 bg-green-dark rounded-full" />
            <div className="absolute top-0 left-[80%] w-1.5 h-2 bg-green-dark rounded-full" />
          </div>
        </div>
        <p className="text-xs text-green-dark">
          Trending up with frequent viral spikes
        </p>
      </div>

      <p className="text-center text-sm font-medium text-ink">
        Same creator. Same effort. Better data.
      </p>
    </div>
  );
}

export function GrowthProof() {
  const [ref, isInView] = useInView({ threshold: 0.15 });

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-4xl md:text-5xl font-bold text-center max-w-3xl mx-auto leading-tight"
        >
          Creators who analyze before posting grow faster. Here's the proof.
        </motion.h2>

        {/* Stat cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
              className="bg-card rounded-2xl border border-ink/10 shadow-sm p-8 text-center space-y-3"
            >
              <div
                className="text-4xl md:text-5xl font-heading font-bold text-lilac-dark"
                style={{ textShadow: '0 0 20px rgba(16, 185, 129, 0.15)' }}
              >
                {stat.arrow ? (
                  <span className="text-green-dark text-5xl md:text-6xl">&uarr;</span>
                ) : (
                  <AnimatedCounter
                    value={stat.value ?? 0}
                    suffix={stat.suffix ?? ''}
                  />
                )}
              </div>
              <h3 className="font-heading text-lg font-semibold">
                {stat.label}
              </h3>
              <p className="text-sm text-ink-light">{stat.detail}</p>
            </motion.div>
          ))}
        </div>

        {/* Competitive framing */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="text-center text-lg font-semibold text-ink"
        >
          &ldquo;You beat 82% of creators in your niche&rdquo; &mdash; see exactly where you stand.
        </motion.p>

        {/* Viral comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          <ViralComparison />
        </motion.div>
      </div>
    </section>
  );
}
