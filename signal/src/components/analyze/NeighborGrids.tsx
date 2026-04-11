import { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { Trophy, TrendingDown } from 'lucide-react';
import { NeighborCard } from './NeighborCard';
import type { NeighborGroup } from '@/src/types/Analysis';

interface NeighborGridsProps {
  readonly neighbors: NeighborGroup;
  readonly winnerSimilarity: number;
  readonly underperformerSimilarity: number;
}

type TabType = 'winners' | 'underperformers';

const INITIAL_COUNT = 5;

export function NeighborGrids({ neighbors, winnerSimilarity, underperformerSimilarity }: NeighborGridsProps) {
  const [activeTab, setActiveTab] = useState<TabType>('winners');
  const [winnersShown, setWinnersShown] = useState(INITIAL_COUNT);
  const [underperformersShown, setUnderperformersShown] = useState(INITIAL_COUNT);

  const loadMoreWinners = useCallback(() => {
    setWinnersShown(neighbors.winners.length);
  }, [neighbors.winners.length]);

  const loadMoreUnderperformers = useCallback(() => {
    setUnderperformersShown(neighbors.underperformers.length);
  }, [neighbors.underperformers.length]);

  const moreWinnersAvailable = winnersShown < neighbors.winners.length;
  const moreUnderperformersAvailable = underperformersShown < neighbors.underperformers.length;
  const moreRelatedToWinners = winnerSimilarity > underperformerSimilarity;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      {/* Mobile: Tabs */}
      <div className="lg:hidden">
        <div className="flex bg-ink/5 rounded-full p-1 mb-4">
          <button
            onClick={() => setActiveTab('winners')}
            className={`flex-1 text-sm font-medium py-2 rounded-full transition-colors ${
              activeTab === 'winners'
                ? 'bg-card text-ink shadow-sm'
                : 'text-ink-light'
            }`}
          >
            <Trophy className="w-4 h-4 inline mr-1" /> Winners
          </button>
          <button
            onClick={() => setActiveTab('underperformers')}
            className={`flex-1 text-sm font-medium py-2 rounded-full transition-colors ${
              activeTab === 'underperformers'
                ? 'bg-card text-ink shadow-sm'
                : 'text-ink-light'
            }`}
          >
            <TrendingDown className="w-4 h-4 inline mr-1" /> Flops
          </button>
        </div>

        {activeTab === 'winners' && (
          <div className="space-y-3">
            {neighbors.winners.slice(0, winnersShown).map((n) => (
              <NeighborCard key={n.id} neighbor={n} type="winner" />
            ))}
            {moreWinnersAvailable && (
              <button
                onClick={loadMoreWinners}
                className="w-full text-sm font-medium text-ink-light hover:text-ink py-2 transition-colors"
              >
                Load more
              </button>
            )}
          </div>
        )}

        {activeTab === 'underperformers' && (
          <div className="space-y-3">
            {neighbors.underperformers.slice(0, underperformersShown).map((n) => (
              <NeighborCard key={n.id} neighbor={n} type="underperformer" />
            ))}
            {moreUnderperformersAvailable && (
              <button
                onClick={loadMoreUnderperformers}
                className="w-full text-sm font-medium text-ink-light hover:text-ink py-2 transition-colors"
              >
                Load more
              </button>
            )}
          </div>
        )}
      </div>

      {/* Desktop: Side by side */}
      <div className="hidden lg:grid lg:grid-cols-2 gap-6">
        {/* Winners column */}
        <div>
          <h3 className="text-sm font-semibold text-green-dark mb-3 flex items-center gap-1.5">
            <Trophy className="w-4 h-4 inline mr-1" /> Similar Winners
          </h3>
          <div className="space-y-3">
            {neighbors.winners.slice(0, winnersShown).map((n) => (
              <NeighborCard key={n.id} neighbor={n} type="winner" />
            ))}
            {moreWinnersAvailable && (
              <button
                onClick={loadMoreWinners}
                className="w-full text-sm font-medium text-ink-light hover:text-ink py-2 transition-colors"
              >
                Load more
              </button>
            )}
          </div>
        </div>

        {/* Underperformers column */}
        <div>
          <h3 className="text-sm font-semibold text-red-dark mb-3 flex items-center gap-1.5">
            <TrendingDown className="w-4 h-4 inline mr-1" /> Similar Underperformers
          </h3>
          <div className="space-y-3">
            {neighbors.underperformers.slice(0, underperformersShown).map((n) => (
              <NeighborCard key={n.id} neighbor={n} type="underperformer" />
            ))}
            {moreUnderperformersAvailable && (
              <button
                onClick={loadMoreUnderperformers}
                className="w-full text-sm font-medium text-ink-light hover:text-ink py-2 transition-colors"
              >
                Load more
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Summary line */}
      <p className="text-sm text-ink-light text-center mt-6">
        Your reel is more similar to the{' '}
        <span className={`font-semibold ${moreRelatedToWinners ? 'text-green-dark' : 'text-red-dark'}`}>
          {moreRelatedToWinners ? 'winners' : 'underperformers'}
        </span>{' '}
        than the {moreRelatedToWinners ? 'underperformers' : 'winners'}. But here&apos;s what separates them:
      </p>
    </motion.div>
  );
}
