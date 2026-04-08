import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { AnalysisCard } from '@/src/components/dashboard/AnalysisCard';
import { mockRecentAnalyses } from '@/src/data/mockDashboardData';

export function RecentAnalyses() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-ink">Recent Analyses</h2>
        <button
          type="button"
          className="text-sm font-medium text-lilac-dark hover:underline"
        >
          See All <ArrowRight className="w-3 h-3 inline ml-0.5" />
        </button>
      </div>

      {/* Mobile: horizontal scroll */}
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 lg:hidden snap-x snap-mandatory">
        {mockRecentAnalyses.map((analysis) => (
          <div key={analysis.id} className="snap-start shrink-0 w-[240px]">
            <AnalysisCard analysis={analysis} />
          </div>
        ))}
      </div>

      {/* Desktop: grid */}
      <div className="hidden lg:grid lg:grid-cols-5 gap-4">
        {mockRecentAnalyses.map((analysis) => (
          <AnalysisCard key={analysis.id} analysis={analysis} />
        ))}
      </div>
    </motion.div>
  );
}
