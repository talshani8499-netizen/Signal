import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { AnalysisCard } from '@/src/components/dashboard/AnalysisCard';
import { mockRecentAnalyses } from '@/src/data/mockDashboardData';

function AnalyzeCTA() {
  return (
    <Link
      to="/analyze"
      className="rounded-xl border-2 border-dashed border-lilac-dark/30 flex flex-col items-center justify-center gap-2 group hover:border-lilac-dark/60 hover:bg-lilac/5 transition-all cursor-pointer aspect-[3/4]"
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform"
        style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}
      >
        <Search className="w-5 h-5" />
      </div>
      <span className="font-heading font-semibold text-sm text-lilac-dark">Analyze Content</span>
      <span className="text-xs text-ink-light">Paste a reel URL</span>
    </Link>
  );
}

export function RecentAnalyses() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-ink">Recent Analysis</h2>
        <button
          type="button"
          className="text-xs font-medium text-lilac-dark hover:underline cursor-pointer"
        >
          See All <ArrowRight className="w-3 h-3 inline ml-0.5" />
        </button>
      </div>

      {/* Mobile: horizontal scroll */}
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 lg:hidden snap-x snap-mandatory">
        <div className="snap-start shrink-0 w-[140px]">
          <AnalyzeCTA />
        </div>
        {mockRecentAnalyses.map((analysis) => (
          <div key={analysis.id} className="snap-start shrink-0 w-[140px]">
            <AnalysisCard analysis={analysis} />
          </div>
        ))}
      </div>

      {/* Desktop: grid */}
      <div className="hidden lg:grid lg:grid-cols-6 gap-3 items-start">
        <AnalyzeCTA />
        {mockRecentAnalyses.map((analysis) => (
          <AnalysisCard key={analysis.id} analysis={analysis} />
        ))}
      </div>
    </motion.div>
  );
}
