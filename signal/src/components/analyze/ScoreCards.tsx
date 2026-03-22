import { motion } from 'motion/react';
import { AnimatedCounter } from '@/src/components/shared/AnimatedCounter';
import type { AnalysisResult } from '@/src/types/Analysis';

interface ScoreCardsProps {
  readonly result: AnalysisResult;
}

function getPercentileLabel(percentile: number): string {
  return percentile >= 50 ? `Top ${100 - percentile}%` : `Bottom ${percentile}%`;
}

function getPercentileColor(percentile: number): string {
  if (percentile >= 80) return 'text-green-dark';
  if (percentile <= 20) return 'text-red-dark';
  return 'text-amber-dark';
}

function getArcColor(percentile: number): string {
  if (percentile >= 80) return '#10B981';
  if (percentile <= 20) return '#EF4444';
  return '#F59E0B';
}

function PercentileGauge({ percentile }: { readonly percentile: number }) {
  // Semicircular gauge using SVG
  const radius = 60;
  const strokeWidth = 10;
  const cx = 70;
  const cy = 70;
  const circumference = Math.PI * radius;
  const progress = (percentile / 100) * circumference;
  const color = getArcColor(percentile);

  return (
    <svg viewBox="0 0 140 80" className="w-full max-w-[180px]">
      {/* Background arc */}
      <path
        d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
        fill="none"
        stroke="#E5E7EB"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Progress arc */}
      <path
        d={`M ${cx - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cx + radius} ${cy}`}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${progress} ${circumference}`}
        className="transition-all duration-1000 ease-out"
      />
    </svg>
  );
}

const nicheLabels: Record<string, string> = {
  ecommerce: 'E-commerce',
  fitness: 'Fitness',
  beauty: 'Beauty',
  food: 'Food',
  'real-estate': 'Real Estate',
};

export function ScoreCards({ result }: ScoreCardsProps) {
  const percentileColor = getPercentileColor(result.percentileRank);
  const nicheLabel = nicheLabels[result.niche] ?? result.niche;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="grid grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {/* HERO: Percentile Rank — spans 2 cols on mobile */}
      <div className="col-span-2 bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex flex-col items-center text-center">
        <PercentileGauge percentile={result.percentileRank} />
        <div className={`text-3xl font-bold font-mono ${percentileColor} -mt-2`}>
          <AnimatedCounter
            value={100 - result.percentileRank}
            suffix="%"
            prefix="Top "
          />
        </div>
        <p className="text-sm text-ink-light mt-1">
          vs. {result.totalReelsInNiche.toLocaleString()} reels in {nicheLabel}
        </p>
      </div>

      {/* Winner Similarity */}
      <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex flex-col items-center text-center">
        <span className="text-2xl mb-1">{'\u{1F3C6}'}</span>
        <div className="text-2xl font-bold font-mono text-green-dark">
          <AnimatedCounter value={result.winnerSimilarity} suffix="%" />
        </div>
        <p className="text-xs text-ink-light mt-1">Resembles top performers</p>
      </div>

      {/* Underperformer Similarity */}
      <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex flex-col items-center text-center">
        <span className="text-2xl mb-1">{'\u26A0\uFE0F'}</span>
        <div className="text-2xl font-bold font-mono text-red-dark">
          <AnimatedCounter value={result.underperformerSimilarity} suffix="%" />
        </div>
        <p className="text-xs text-ink-light mt-1">Resembles underperformers</p>
      </div>

      {/* Predicted Like Rate — spans 2 on mobile for balance, or fits in row on desktop */}
      <div className="col-span-2 lg:col-span-4 bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex items-center justify-center gap-6">
        <div className="flex items-center gap-3">
          <span className="text-2xl">{'\u2764\uFE0F'}</span>
          <div>
            <div className="text-2xl font-bold font-mono text-ink">
              <AnimatedCounter value={result.predictedLikeRate} suffix="%" decimals={1} />
            </div>
            <p className="text-xs text-ink-light">Predicted Like Rate</p>
          </div>
        </div>
        <div className="w-px h-10 bg-ink/10" />
        <div className="text-sm text-ink-light">
          Niche avg: <span className="font-mono font-medium text-ink">{result.nicheAvgLikeRate}%</span>
        </div>
      </div>
    </motion.div>
  );
}
