import { motion } from 'motion/react';
import { NicheBadge } from '@/src/components/shared/NicheBadge';
import type { AnalysisResult } from '@/src/types/Analysis';

interface ReelPreviewProps {
  readonly result: AnalysisResult;
}

export function ReelPreview({ result }: ReelPreviewProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="flex items-start gap-4 p-4 bg-card rounded-2xl border border-ink/10 shadow-sm"
    >
      <img
        src={result.reelThumbnail}
        alt={result.reelTitle}
        className="w-20 h-32 rounded-xl object-cover flex-shrink-0"
      />
      <div className="flex flex-col gap-2 min-w-0">
        <h3 className="font-semibold text-ink text-base leading-snug line-clamp-2">
          {result.reelTitle}
        </h3>
        <p className="text-sm text-ink-light">{result.creatorHandle}</p>
        <NicheBadge niche={result.niche} />
      </div>
    </motion.div>
  );
}
