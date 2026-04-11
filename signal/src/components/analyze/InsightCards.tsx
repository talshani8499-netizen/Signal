import { motion } from 'motion/react';
import { InsightCard } from './InsightCard';
import type { Insight } from '@/src/types';

interface InsightCardsProps {
  readonly insights: readonly Insight[];
}

export function InsightCards({ insights }: InsightCardsProps) {
  return (
    <div>
      <h2 className="font-heading text-2xl font-bold text-ink mb-1">
        What the data says about your reel
      </h2>
      <p className="text-ink-light text-sm mb-6">
        {insights.length} insights generated from comparing your video&apos;s winners vs.
        underperformers
      </p>
      <div className="flex flex-col gap-4">
        {insights.map((insight, index) => (
          <motion.div
            key={`${insight.tag}-${insight.headline}`}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 * index, duration: 0.4, ease: 'easeOut' }}
          >
            <InsightCard insight={insight} />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
