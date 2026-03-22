import { motion } from 'motion/react';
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

function getVerdictEmoji(verdict: VerdictType): string {
  switch (verdict) {
    case 'winner':
      return '\u{1F3C6}';
    case 'solid':
      return '\u{1F4CA}';
    case 'needs-work':
      return '\u{1F4C9}';
    case 'flop':
      return '\u{1F6A8}';
  }
}

export function VerdictBanner({ verdict }: VerdictBannerProps) {
  const config = getVerdictConfig(verdict);
  const emoji = getVerdictEmoji(verdict);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className={`${config.bgColor} ${config.borderColor} border-l-4 rounded-2xl p-5 text-center bg-card shadow-sm`}
    >
      <p className={`text-lg md:text-xl font-bold ${config.textColor}`}>
        {emoji} {config.message}
      </p>
    </motion.div>
  );
}
