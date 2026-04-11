import { motion } from 'motion/react';
import { TrendingUp } from 'lucide-react';
import { AnimatedCounter } from '@/src/components/shared/AnimatedCounter';
import { mockCreatorScore } from '@/src/data/mockDashboardData';

export function ScoreCard() {
  const { score, maxScore, monthlyChange } = mockCreatorScore;
  const fillPercent = (score / maxScore) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-card rounded-xl border border-ink/10 shadow-sm p-3 h-fit flex flex-col"
    >
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xs font-semibold text-ink-light uppercase tracking-wider">Creator Score</h2>
        <span className="text-xs text-green-dark font-semibold flex items-center gap-1 bg-green/10 px-2 py-0.5 rounded-full">
          <TrendingUp className="w-3.5 h-3.5" /> +{monthlyChange} this month
        </span>
      </div>

      <div className="flex items-baseline gap-2 mb-3">
        <span className="text-2xl font-heading font-bold tracking-tight bg-clip-text text-transparent" style={{ backgroundImage: 'linear-gradient(135deg, #A855F7, #6366F1)' }}>
          <AnimatedCounter value={score} />
        </span>
        <span className="text-ink-light text-sm">/ {maxScore}</span>
      </div>

      <div className="relative mb-3">
        <div className="w-full h-3 rounded-full bg-ink/8 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${fillPercent}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="h-full rounded-full relative overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}
          >
            <span className="absolute inset-0 animate-pulse opacity-25 bg-white rounded-full" />
          </motion.div>
        </div>
        <div className="absolute inset-x-0 top-0 h-3 pointer-events-none">
          {[25, 50, 75].map((m) => (
            <div key={m} className="absolute w-px h-full bg-white/30" style={{ left: `${m}%` }} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-x-3 gap-y-2 mt-2">
        <Stat label="Analyses" value={String(mockCreatorScore.analysesDone)} />
        <Stat label="Avg" value={`Top ${100 - mockCreatorScore.avgPercentile}%`} />
        <Stat label="Best" value={`Top ${100 - mockCreatorScore.bestPercentile}%`} />
        <Stat label="Trend" value="Improving" icon />
      </div>
    </motion.div>
  );
}

function Stat({ label, value, icon }: { readonly label: string; readonly value: string; readonly icon?: boolean }) {
  return (
    <div>
      <p className="text-[10px] text-ink-light uppercase tracking-wider">{label}</p>
      <p className="text-sm font-semibold text-ink flex items-center gap-0.5">
        {icon && <TrendingUp className="w-3 h-3 text-green-dark" />}
        {value}
      </p>
    </div>
  );
}
