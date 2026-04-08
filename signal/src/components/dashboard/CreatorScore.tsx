import { motion } from 'motion/react';
import { TrendingUp } from 'lucide-react';
import { AnimatedCounter } from '@/src/components/shared/AnimatedCounter';
import { mockCreatorScore } from '@/src/data/mockDashboardData';

const stats = [
  {
    label: 'Analyses done',
    value: String(mockCreatorScore.analysesDone),
  },
  {
    label: 'Avg percentile',
    value: `Top ${100 - mockCreatorScore.avgPercentile}%`,
  },
  {
    label: 'Best reel',
    value: `Top ${100 - mockCreatorScore.bestPercentile}%`,
  },
  {
    label: 'Trend',
    value: 'Improving',
    showTrendIcon: true,
  },
];

export function CreatorScore() {
  const { score, maxScore, monthlyChange } = mockCreatorScore;
  const fillPercent = (score / maxScore) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card rounded-2xl border border-ink/10 shadow-sm p-6 sm:p-8"
    >
      <h2 className="text-lg font-semibold text-ink mb-4">Your Creator Score</h2>

      {/* Score + Progress bar */}
      <div className="flex items-center gap-4 mb-3">
        <span className="text-4xl font-bold tracking-tight text-ink">
          <AnimatedCounter value={score} />
        </span>
        <span className="text-ink-light text-lg">/ {maxScore}</span>
      </div>

      <div className="w-full h-4 rounded-full bg-ink/10 overflow-hidden mb-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${fillPercent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-lilac-dark to-lilac-dark/70"
        />
      </div>

      <p className="text-sm text-ink-light mb-6">
        <TrendingUp className="w-4 h-4 inline mr-1" /> +{monthlyChange} points this month
      </p>

      {/* Mini stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <p className="text-xs text-ink-light uppercase tracking-wider mb-0.5">
              {stat.label}
            </p>
            <p className="text-sm font-semibold text-ink flex items-center gap-1 justify-center sm:justify-start">
              {'showTrendIcon' in stat && stat.showTrendIcon && <TrendingUp className="w-3.5 h-3.5" />}
              {stat.value}
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
