import React from 'react';
import { motion } from 'motion/react';
import { Trophy, BarChart3, TrendingDown, AlertTriangle } from 'lucide-react';
import type { VerdictType } from '@/src/types/Analysis';

interface VerdictBannerProps {
  readonly verdict: VerdictType;
  readonly percentile: number;
}

interface VerdictConfig {
  readonly message: string;
  readonly textColor: string;
  readonly borderColor: string;
  readonly bgColor: string;
}

function getVerdictConfig(verdict: VerdictType): VerdictConfig {
  switch (verdict) {
    case 'winner':
      return {
        message: 'This reel has winner DNA.',
        textColor: 'text-green-dark',
        borderColor: 'border-l-green',
        bgColor: 'bg-green/5',
      };
    case 'solid':
      return {
        message: 'Solid reel. Here\'s how to push it higher.',
        textColor: 'text-amber-dark',
        borderColor: 'border-l-amber',
        bgColor: 'bg-amber/5',
      };
    case 'needs-work':
      return {
        message: 'This reel needs work -- and we\'ll show you what.',
        textColor: 'text-red-dark',
        borderColor: 'border-l-red',
        bgColor: 'bg-red/5',
      };
    case 'flop':
      return {
        message: 'This reel is trending toward a flop. Let\'s fix it.',
        textColor: 'text-red-dark',
        borderColor: 'border-l-red',
        bgColor: 'bg-red/5',
      };
  }
}

function getVerdictIcon(verdict: VerdictType): React.ReactNode {
  const className = "w-5 h-5 inline mr-1";
  switch (verdict) {
    case 'winner':
      return <Trophy className={className} />;
    case 'solid':
      return <BarChart3 className={className} />;
    case 'needs-work':
      return <TrendingDown className={className} />;
    case 'flop':
      return <AlertTriangle className={className} />;
  }
}

function getVerdictGlow(verdict: VerdictType): React.CSSProperties {
  switch (verdict) {
    case 'winner':
      return { boxShadow: '0 0 30px rgba(16, 185, 129, 0.1)' };
    case 'solid':
      return { boxShadow: '0 0 30px rgba(245, 158, 11, 0.08)' };
    default:
      return {};
  }
}

export function VerdictBanner({ verdict, percentile }: VerdictBannerProps) {
  const config = getVerdictConfig(verdict);
  const icon = getVerdictIcon(verdict);
  const glowStyle = getVerdictGlow(verdict);
  const displayPercentile = 100 - percentile;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`${config.bgColor} ${config.borderColor} border-l-4 rounded-2xl p-5 text-center bg-card shadow-sm`}
      style={glowStyle}
    >
      <p className={`text-xl md:text-2xl font-heading font-bold ${config.textColor}`}>
        {icon} {config.message}
        <span className="text-sm font-medium text-ink-light ml-2">Top {displayPercentile}%</span>
      </p>
    </motion.div>
  );
}
