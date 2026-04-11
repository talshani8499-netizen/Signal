import { useState, useCallback } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { DashboardLayout } from '@/src/components/dashboard/DashboardLayout';
import type { DashboardTab } from '@/src/components/dashboard/types';
import { UploadState } from '@/src/components/analyze/UploadState';
import { ProcessingState } from '@/src/components/analyze/ProcessingState';
import { ResultsHeader } from '@/src/components/analyze/ResultsHeader';
import { ReelPreview } from '@/src/components/analyze/ReelPreview';
import { VerdictBanner } from '@/src/components/analyze/VerdictBanner';
import { ScoreCards } from '@/src/components/analyze/ScoreCards';
import { DistributionBar } from '@/src/components/analyze/DistributionBar';
import { NeighborGrids } from '@/src/components/analyze/NeighborGrids';
import { InsightCards } from '@/src/components/analyze/InsightCards';
import { ShareCard } from '@/src/components/analyze/ShareCard';
import { ResultsCTA } from '@/src/components/analyze/ResultsCTA';
import { FloatingCTABar } from '@/src/components/analyze/FloatingCTABar';
import { mockAnalysisResult } from '@/src/data/mockAnalysisData';
import type { AnalysisResult } from '@/src/types';

type ScreenState = 'upload' | 'processing' | 'results';

export default function Analyze() {
  const [state, setState] = useState<ScreenState>('upload');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const nav = useNavigate();

  const handleAnalyze = () => {
    setState('processing');
  };

  const handleProcessingComplete = () => {
    setResult(mockAnalysisResult);
    setState('results');
  };

  const handleTabChange = useCallback((tab: DashboardTab) => {
    if (tab === 'new') return; // already here
    if (tab === 'trends') { nav('/trends'); return; }
    nav(tab === 'home' ? '/dashboard' : `/dashboard?tab=${tab}`);
  }, [nav]);

  return (
    <DashboardLayout activeTab="new" onTabChange={handleTabChange}>
    <div>
      <AnimatePresence mode="wait">
        {state === 'upload' && (
          <motion.div
            key="upload"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="max-w-2xl mx-auto px-4 pt-20 pb-32">
              <UploadState onAnalyze={handleAnalyze} />
            </div>
          </motion.div>
        )}

        {state === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <ProcessingState onComplete={handleProcessingComplete} />
          </motion.div>
        )}

        {state === 'results' && result !== null && (
          <motion.div
            key="results"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ResultsHeader niche={result.niche} />

            <div className="max-w-4xl mx-auto px-4 pt-4 pb-32 space-y-8">
              <ReelPreview result={result} />
              <VerdictBanner
                verdict={result.verdict}
                percentile={result.percentileRank}
              />
              <ScoreCards result={result} />
              <DistributionBar
                percentile={result.percentileRank}
                niche={result.niche}
                totalReels={result.totalReelsInNiche}
              />
              <NeighborGrids
                neighbors={result.neighbors}
                winnerSimilarity={result.winnerSimilarity}
                underperformerSimilarity={result.underperformerSimilarity}
              />
              <InsightCards insights={result.insights} />
              <ShareCard
                percentile={result.percentileRank}
                niche={result.niche}
                verdict={result.verdict}
              />
              <ResultsCTA verdict={result.verdict} />

              {/* Save results prompt for unauthenticated users */}
              <div className="text-center pt-4">
                <a
                  href="/auth?context=post-analysis"
                  className="text-sm text-lilac-dark hover:underline"
                >
                  Create an account to save your results <ArrowRight className="w-3 h-3 inline ml-0.5" />
                </a>
              </div>
            </div>

            <FloatingCTABar />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
    </DashboardLayout>
  );
}
