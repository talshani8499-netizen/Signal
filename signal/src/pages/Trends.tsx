import { useState, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { TrendingUp, Clock } from 'lucide-react';
import { DashboardLayout } from '@/src/components/dashboard/DashboardLayout';
import type { DashboardTab } from '@/src/components/dashboard/types';
import { NicheSelector } from '@/src/components/trends/NicheSelector';
import type { NicheOption } from '@/src/components/trends/NicheSelector';
import { TrendsFeed } from '@/src/components/trends/TrendsFeed';
import { TrendDetailView } from '@/src/components/trends/TrendDetail';
import { TrendsStickyBar } from '@/src/components/trends/TrendsStickyBar';
import { useUser } from '@/src/contexts/UserContext';
import {
  mockSpotlight,
  mockRisingTrends,
  mockAudioTrends,
  mockHookPatterns,
  mockOptimalSpecs,
  mockTopPerformers,
} from '@/src/data/mockTrendsData';
import type { TrendDetail } from '@/src/types/Trend';
import type { TrendCard } from '@/src/types/Trend';

// Mock detail data builder — in production this would come from an API
function buildMockDetail(card: TrendCard): TrendDetail {
  return {
    ...card,
    whyItWorks:
      'This trend taps into the psychological principle of curiosity gaps and visual transformation. Viewers are drawn to content that shows dramatic change, making them more likely to watch to completion and engage. The format naturally encourages saves for later reference.',
    dataPoints: [
      `${card.dataInsight}`,
      'Average completion rate: 73% (vs 45% niche average)',
      'Reels using this trend get 2.8x more saves',
      'Peak posting time: 6-8 PM local time for maximum reach',
      'Trending in 4 out of 5 niches currently tracked',
    ],
    topExamples: card.exampleReels.slice(0, 3).map((reel) => ({
      reel,
      description: 'High-performing example using this trend format with strong hook and clear CTA',
      duration: '12 seconds',
    })),
    howToUse: [
      'Start with a compelling visual hook in the first 1.5 seconds',
      'Use the trending audio or sound pattern associated with this trend',
      'Keep your reel between 7-15 seconds for optimal completion rate',
      'Add a clear call-to-action in your caption and on-screen text',
      'Post during peak hours (6-8 PM) for maximum initial distribution',
    ],
  };
}

export default function Trends() {
  const { isPro } = useUser();
  const [selectedNiche, setSelectedNiche] = useState<NicheOption>('all');
  const [selectedTrendId, setSelectedTrendId] = useState<string | null>(null);

  const allTrends = useMemo<readonly TrendCard[]>(
    () => [mockSpotlight, ...mockRisingTrends, ...mockAudioTrends, ...mockHookPatterns],
    []
  );

  const selectedTrendDetail = useMemo<TrendDetail | null>(() => {
    if (!selectedTrendId) return null;
    const card = allTrends.find((t) => t.id === selectedTrendId);
    if (!card) return null;
    return buildMockDetail(card);
  }, [selectedTrendId, allTrends]);

  const handleSelectTrend = useCallback((id: string) => {
    setSelectedTrendId(id);
  }, []);

  const handleCloseTrendDetail = useCallback(() => {
    setSelectedTrendId(null);
  }, []);

  const handleSelectNiche = useCallback((niche: NicheOption) => {
    setSelectedNiche(niche);
  }, []);

  const navTo = useNavigate();
  const handleTabChange = useCallback((tab: DashboardTab) => {
    if (tab === 'new') { navTo('/analyze'); return; }
    if (tab === 'trends') return; // already here
    navTo(tab === 'home' ? '/dashboard' : `/dashboard?tab=${tab}`);
  }, [navTo]);

  return (
    <DashboardLayout activeTab="trends" onTabChange={handleTabChange}>
      <>
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col gap-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <TrendingUp className="h-7 w-7 text-lilac-dark" />
              <h1 className="font-heading font-bold text-2xl md:text-3xl text-ink">
                Niche Trends
                <span className="inline-flex items-center gap-1.5 ml-2"><span className="w-2 h-2 rounded-full bg-red-dark animate-pulse" /><span className="text-xs font-medium text-red-dark">Live</span></span>
              </h1>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-card px-3 py-1 text-xs font-medium text-ink shadow-sm border border-ink/10">
              <Clock className="h-3.5 w-3.5 text-green-dark" />
              Updated 2h ago
            </span>
          </div>
          <NicheSelector selected={selectedNiche} onSelect={handleSelectNiche} />
        </motion.div>

        {/* Feed */}
        <div className="mt-8">
          <TrendsFeed
            spotlight={mockSpotlight}
            risingTrends={[...mockRisingTrends]}
            audioTrends={[...mockAudioTrends]}
            hookPatterns={[...mockHookPatterns]}
            optimalSpecs={[...mockOptimalSpecs]}
            topPerformers={[...mockTopPerformers]}
            onSelectTrend={handleSelectTrend}
          />
        </div>

        {/* Trend Detail Modal */}
        <TrendDetailView
          trend={selectedTrendDetail}
          onClose={handleCloseTrendDetail}
        />

        {/* Sticky upgrade bar for mobile free users */}
        {!isPro && <TrendsStickyBar />}
      </>
    </DashboardLayout>
  );
}
