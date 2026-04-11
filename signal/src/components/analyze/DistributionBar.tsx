import { motion } from 'motion/react';
import { ChevronUp } from 'lucide-react';

interface DistributionBarProps {
  readonly percentile: number;
  readonly niche: string;
  readonly totalReels: number;
}

const nicheLabels: Record<string, string> = {
  ecommerce: 'E-commerce',
  fitness: 'Fitness',
  beauty: 'Beauty',
  food: 'Food',
  'real-estate': 'Real Estate',
};

export function DistributionBar({ percentile, niche, totalReels }: DistributionBarProps) {
  const nicheLabel = nicheLabels[niche] ?? niche;
  const position = percentile; // percentile maps directly to position (0 = left, 100 = right)
  const displayLabel = percentile >= 50 ? `Top ${100 - percentile}%` : `Bottom ${percentile}%`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5"
    >
      {/* Marker area */}
      <div className="relative mb-2 h-10">
        <motion.div
          initial={{ left: '0%' }}
          animate={{ left: `${position}%` }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.6 }}
          className="absolute -translate-x-1/2 flex flex-col items-center"
        >
          <div className="bg-ink text-warm-bg text-xs font-semibold px-2 py-1 rounded-md whitespace-nowrap">
            Your reel &middot; {displayLabel}
          </div>
          <ChevronUp className="w-5 h-5 text-ink -mt-1" />
        </motion.div>
      </div>

      {/* Distribution bar */}
      <div className="flex h-4 rounded-full overflow-hidden">
        <div className="bg-gradient-to-r from-red-dark to-red w-[20%]" />
        <div className="bg-gradient-to-r from-amber-dark to-amber w-[60%]" />
        <div className="bg-gradient-to-r from-green-dark to-green w-[20%]" />
      </div>

      {/* Labels */}
      <div className="flex justify-between mt-2 text-xs text-ink-light">
        <span>Underperformers</span>
        <span>Average</span>
        <span>Winners</span>
      </div>

      {/* Summary */}
      <p className="text-sm text-ink-light mt-4 text-center">
        Your reel outperforms <span className="font-semibold text-ink">{percentile}%</span> of {nicheLabel} content in our database
        ({totalReels.toLocaleString()} reels analyzed)
      </p>
    </motion.div>
  );
}
