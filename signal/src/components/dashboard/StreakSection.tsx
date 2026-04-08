import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { Flame, Trophy, Clapperboard, ArrowRight } from 'lucide-react';
import { mockStreak, mockRecentAnalyses } from '@/src/data/mockDashboardData';
import { PercentileBadge } from '@/src/components/shared/PercentileBadge';
import { ProGate } from '@/src/components/shared/ProGate';

function StreakCard() {
  const { weeks, targetWeeks } = mockStreak;
  const dots = Array.from({ length: targetWeeks }, (_, i) => i < weeks);

  return (
    <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex flex-col">
      <h3 className="text-sm font-semibold text-ink mb-3">
        <Flame className="w-4 h-4 inline mr-1" /> {weeks}-week streak
      </h3>
      <div className="flex items-center gap-2 mb-3">
        {dots.map((filled, i) => (
          <span
            key={i}
            className={`w-3 h-3 rounded-full ${
              filled ? 'bg-lilac-dark' : 'bg-ink/15'
            }`}
          />
        ))}
      </div>
      <p className="text-xs text-ink-light mt-auto">
        Analyze weekly to keep your streak going
      </p>
    </div>
  );
}

function BestResultCard() {
  const best = mockRecentAnalyses.reduce((prev, curr) =>
    curr.percentile > prev.percentile ? curr : prev
  );

  return (
    <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex flex-col">
      <h3 className="text-sm font-semibold text-ink mb-3">
        <Trophy className="w-4 h-4 inline mr-1" /> Your Best Result
      </h3>
      <div className="flex items-center gap-3 mb-3">
        <img
          src={best.thumbnailUrl}
          alt={best.title}
          className="w-12 h-12 rounded-lg object-cover"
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
          className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex flex-col items-center justify-center text-center opacity-80 w-full cursor-pointer hover:opacity-100 transition-opacity"
        >
          <Clapperboard className="w-7 h-7 text-ink-light mb-2" />
          <h3 className="text-sm font-semibold text-ink mb-1">Build a Blueprint</h3>
          <p className="text-xs text-ink-light mb-3">
            Unlock Reel Blueprints with Pro
          </p>
          <span className="text-xs font-medium text-lilac-dark inline-flex items-center gap-1">
            Upgrade to Pro <ArrowRight className="w-3 h-3" />
          </span>
        </button>
      }
    >
      <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex flex-col items-center justify-center text-center">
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
      className="grid grid-cols-1 sm:grid-cols-3 gap-4"
    >
      <StreakCard />
      <BestResultCard />
      <BlueprintCard />
    </motion.div>
  );
}
