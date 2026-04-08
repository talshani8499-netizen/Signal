import { motion } from 'motion/react';
import { Clock, Maximize2, Type } from 'lucide-react';
import type { OptimalSpec } from '@/src/data/mockTrendsData';

interface OptimalSpecsProps {
  readonly specs: readonly OptimalSpec[];
}

const specIcons: Record<string, typeof Clock> = {
  'Optimal Length': Clock,
  'Aspect Ratio': Maximize2,
  'Caption Length': Type,
};

export function OptimalSpecs({ specs }: OptimalSpecsProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {specs.map((spec, index) => {
        const Icon = specIcons[spec.label] ?? Clock;

        return (
          <motion.div
            key={spec.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="rounded-2xl border border-ink/10 bg-card p-5 shadow-sm"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-lilac/20">
              <Icon className="h-5 w-5 text-lilac-dark" />
            </div>
            <p className="mt-3 text-xs font-medium uppercase tracking-wide text-ink-light">
              {spec.label}
            </p>
            <p className="mt-1 text-xl font-bold text-ink">{spec.value}</p>
            <p className="mt-2 text-xs text-ink-light">{spec.description}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
