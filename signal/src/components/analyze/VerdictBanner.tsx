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

export function VerdictBanner({ verdict }: VerdictBannerProps) {
  const config = getVerdictConfig(verdict);
  const icon = getVerdictIcon(verdict);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`${config.bgColor} ${config.borderColor} border-l-4 rounded-2xl p-5 text-center bg-card shadow-sm`}
    >
      <p className={`text-lg md:text-xl font-bold ${config.textColor}`}>
        {icon} {config.message}
      </p>
    </motion.div>
  );
}
