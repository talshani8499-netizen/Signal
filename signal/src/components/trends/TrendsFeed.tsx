import { motion } from 'motion/react';
import {
  Sparkles,
  TrendingUp,
  Music,
  Zap,
  Settings2,
  Trophy,
} from 'lucide-react';
import { SpotlightCard } from './SpotlightCard';
import { TrendCardComponent } from './TrendCard';
import { AudioTrendCard } from './AudioTrendCard';
import { HookPatternCard } from './HookPatternCard';
import { OptimalSpecs } from './OptimalSpecs';
import { TopPerformersGallery } from './TopPerformersGallery';
import type { TrendCard } from '@/src/types/Trend';
import type { TrendReel } from '@/src/types/Trend';
import type { OptimalSpec } from '@/src/data/mockTrendsData';

interface TrendsFeedProps {
  readonly spotlight: TrendCard;
  readonly risingTrends: readonly TrendCard[];
  readonly audioTrends: readonly TrendCard[];
  readonly hookPatterns: readonly TrendCard[];
  readonly optimalSpecs: readonly OptimalSpec[];
  readonly topPerformers: readonly TrendReel[];
  readonly onSelectTrend: (id: string) => void;
}

interface SectionHeaderProps {
  readonly icon: typeof Sparkles;
  readonly title: string;
}

function SectionHeader({ icon: Icon, title }: SectionHeaderProps) {
  return (
    <div className="sticky top-0 z-10 -mx-1 flex items-center gap-2 bg-warm-bg/95 px-1 py-3 backdrop-blur-sm md:static md:bg-transparent md:backdrop-blur-none">
      <Icon className="h-5 w-5 text-lilac-dark" />
      <h2 className="text-lg font-bold text-ink">{title}</h2>
    </div>
  );
}

export function TrendsFeed({
  spotlight,
  risingTrends,
  audioTrends,
  hookPatterns,
  optimalSpecs,
  topPerformers,
  onSelectTrend,
}: TrendsFeedProps) {
  return (
    <div className="flex flex-col gap-10">
      {/* Spotlight */}
      <section>
        <SectionHeader icon={Sparkles} title="Spotlight" />
        <div className="mt-2">
          <SpotlightCard trend={spotlight} onSelect={onSelectTrend} />
        </div>
      </section>

      {/* Rising Trends */}
      <section>
        <SectionHeader icon={TrendingUp} title="Rising Trends" />
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {risingTrends.map((trend, index) => (
            <motion.div
              key={trend.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <TrendCardComponent trend={trend} onSelect={onSelectTrend} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Trending Audio */}
      <section>
        <SectionHeader icon={Music} title="Trending Audio" />
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audioTrends.map((trend, index) => (
            <motion.div
              key={trend.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <AudioTrendCard trend={trend} onSelect={onSelectTrend} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Hook Patterns */}
      <section>
        <SectionHeader icon={Zap} title="Hook Patterns" />
        <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {hookPatterns.map((trend, index) => (
            <motion.div
              key={trend.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
            >
              <HookPatternCard trend={trend} onSelect={onSelectTrend} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Optimal Specs */}
      <section>
        <SectionHeader icon={Settings2} title="Optimal Specs" />
        <div className="mt-2">
          <OptimalSpecs specs={optimalSpecs} />
        </div>
      </section>

      {/* Top Performers */}
      <section>
        <SectionHeader icon={Trophy} title="Top Performers" />
        <div className="mt-2">
          <TopPerformersGallery reels={topPerformers} />
        </div>
      </section>
    </div>
  );
}
