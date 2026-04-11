import React from 'react';
import { motion } from 'motion/react';
import { Trophy, AlertTriangle, Heart, TrendingUp } from 'lucide-react';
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
  if (percentile >= 80) return 'var(--color-green-dark)';
  if (percentile <= 20) return 'var(--color-red-dark)';
  return 'var(--color-amber-dark)';
}

function getArcGlow(percentile: number): React.CSSProperties {
  if (percentile >= 80) return { filter: 'drop-shadow(0 0 6px rgba(16, 185, 129, 0.3))' };
  if (percentile <= 20) return { filter: 'drop-shadow(0 0 6px rgba(239, 68, 68, 0.3))' };
  return { filter: 'drop-shadow(0 0 6px rgba(245, 158, 11, 0.3))' };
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
        stroke="var(--color-ink)"
        strokeOpacity={0.1}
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
        style={getArcGlow(percentile)}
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
        <div className="inline-flex items-center bg-gradient-to-r from-lilac-dark to-blue-dark text-white px-4 py-2 rounded-full font-heading font-bold text-lg -mt-2">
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
        <Trophy className="w-7 h-7 text-green-dark mb-1" />
        <div className="text-2xl font-bold font-mono text-green-dark">
          <AnimatedCounter value={result.winnerSimilarity} suffix="%" />
        </div>
        <p className="text-xs text-ink-light mt-1">Resembles top performers</p>
      </div>

      {/* Underperformer Similarity */}
      <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex flex-col items-center text-center">
        <AlertTriangle className="w-7 h-7 text-red-dark mb-1" />
        <div className="text-2xl font-bold font-mono text-red-dark">
          <AnimatedCounter value={result.underperformerSimilarity} suffix="%" />
        </div>
        <p className="text-xs text-ink-light mt-1">Resembles underperformers</p>
      </div>

      {/* Predicted Like Rate — spans 2 on mobile for balance, or fits in row on desktop */}
      <div className="col-span-2 lg:col-span-4 bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex items-center justify-center gap-6">
        <div className="flex items-center gap-3">
          <Heart className="w-7 h-7 text-red" />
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
          {result.predictedLikeRate > result.nicheAvgLikeRate && (
            <span className="ml-2 text-green-dark font-semibold inline-flex items-center gap-0.5">
              <TrendingUp className="w-3.5 h-3.5" />
              +{(result.predictedLikeRate - result.nicheAvgLikeRate).toFixed(1)}%
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
}
