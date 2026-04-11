import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Trophy, Clapperboard, ArrowRight } from 'lucide-react';
import { mockRecentAnalyses } from '@/src/data/mockDashboardData';
import { PercentileBadge } from '@/src/components/shared/PercentileBadge';
import { ProGate } from '@/src/components/shared/ProGate';

function BestResultCard() {
  const best = mockRecentAnalyses.reduce((prev, curr) =>
    curr.percentile > prev.percentile ? curr : prev
  );

  return (
    <div
      className="bg-card rounded-2xl border shadow-sm p-4 flex flex-col flex-1"
      style={{
        borderColor: 'rgba(16, 185, 129, 0.3)',
        boxShadow: '0 0 20px rgba(16, 185, 129, 0.08)',
      }}
    >
      <h3 className="text-sm font-semibold text-ink mb-3">
        <Trophy className="w-4 h-4 inline mr-1" /> Your Best Result
      </h3>
      <div className="flex items-center gap-3 mb-3">
        <img
          src={best.thumbnailUrl}
          alt={best.title}
          className="w-16 h-16 rounded-xl object-cover shadow-sm"
          referrerPolicy="no-referrer"
        />
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink truncate">{best.title}</p>
          <div className="flex items-center gap-2 mt-1">
            <PercentileBadge percentile={best.percentile} size="sm" />
          </div>
        </div>
      </div>
      <span className="text-xs text-ink-light bg-ink/5 rounded-full px-2 py-0.5 w-fit mt-auto capitalize">
        {best.niche}
      </span>
    </div>
  );
}

function BlueprintCard() {
  const navigate = useNavigate();

  return (
    <ProGate
      featureName="Reel Blueprints"
      fallback={
        <button
          type="button"
          onClick={() => navigate('/#pricing')}
          className="bg-card rounded-2xl border border-lilac/30 shadow-sm p-4 flex flex-col items-center justify-center text-center w-full cursor-pointer hover:border-lilac-dark/30 hover:shadow-md transition-all flex-1 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-[0.03]" style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }} />
          <div className="relative">
            <Clapperboard className="w-7 h-7 text-lilac-dark mb-2 mx-auto" />
            <h3 className="text-sm font-semibold text-ink mb-1">Build a Blueprint</h3>
            <p className="text-xs text-ink-light mb-3">
              Unlock Reel Blueprints with Pro
            </p>
            <span className="text-xs font-medium text-white inline-flex items-center gap-1 px-3 py-1 rounded-full" style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}>
              Upgrade to Pro <ArrowRight className="w-3 h-3" />
            </span>
          </div>
        </button>
      }
    >
      <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-4 flex flex-col items-center justify-center text-center flex-1">
        <Clapperboard className="w-7 h-7 text-ink-light mb-2" />
        <h3 className="text-sm font-semibold text-ink mb-1">Build a Blueprint</h3>
        <p className="text-xs text-ink-light mb-3">
          Create a winning template from your top reels
        </p>
        <button
          type="button"
          onClick={() => navigate('/ideas')}
          className="text-xs font-medium bg-lilac text-lilac-dark px-4 py-1.5 rounded-full hover:bg-lilac-hover transition-colors"
        >
          Start Building
        </button>
      </div>
    </ProGate>
  );
}

export function StreakSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="flex flex-col gap-3 h-full"
    >
      <BestResultCard />
      <BlueprintCard />
    </motion.div>
  );
}
