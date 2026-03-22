import { motion } from 'motion/react';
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
    value: '\u25B2 Improving',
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
        {'\u{1F4C8}'} +{monthlyChange} points this month
      </p>

      {/* Mini stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <p className="text-xs text-ink-light uppercase tracking-wider mb-0.5">
              {stat.label}
            </p>
            <p className="text-sm font-semibold text-ink">{stat.value}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
