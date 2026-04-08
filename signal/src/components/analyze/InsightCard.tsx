import { ArrowRight } from 'lucide-react';
import type { Insight, InsightTag } from '@/src/types';

interface InsightCardProps {
  readonly insight: Insight;
}

interface TagConfig {
  readonly label: string;
  readonly borderColor: string;
  readonly pillBg: string;
  readonly pillText: string;
}

function getTagConfig(tag: InsightTag): TagConfig {
  switch (tag) {
    case 'strength':
      return {
        label: 'STRENGTH',
        borderColor: 'border-l-green',
        pillBg: 'bg-green/15',
        pillText: 'text-green-dark',
      };
    case 'improve':
      return {
        label: 'IMPROVE',
        borderColor: 'border-l-amber',
        pillBg: 'bg-amber/15',
        pillText: 'text-amber-dark',
      };
    case 'risk':
      return {
        label: 'RISK',
        borderColor: 'border-l-red',
        pillBg: 'bg-red/15',
        pillText: 'text-red-dark',
      };
    case 'pattern':
      return {
        label: 'PATTERN',
        borderColor: 'border-l-blue',
        pillBg: 'bg-blue/15',
        pillText: 'text-blue-dark',
      };
  }
}

export function InsightCard({ insight }: InsightCardProps) {
  const config = getTagConfig(insight.tag);

  return (
    <div
      className={`bg-card rounded-xl p-5 border border-ink/10 ${config.borderColor} border-l-4`}
    >
      <span
        className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${config.pillBg} ${config.pillText} mb-3`}
      >
        {config.label}
      </span>
      <h4 className="text-lg font-bold text-ink mb-2">{insight.headline}</h4>
      <p className="text-sm text-ink-light mb-3">{insight.dataPoint}</p>
      <p className="text-sm text-ink-light italic flex items-start gap-1.5">
        <ArrowRight className="w-4 h-4 shrink-0 mt-0.5" /> {insight.recommendation}
      </p>
    </div>
  );
}
