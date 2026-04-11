import React, { useState, useCallback } from 'react';
import { ArrowRight, Shield, ArrowUpCircle, AlertTriangle, Lightbulb, ClipboardCopy, Check } from 'lucide-react';
import type { Insight, InsightTag } from '@/src/types';

interface InsightCardProps {
  readonly insight: Insight;
}

interface TagConfig {
  readonly label: string;
  readonly borderColor: string;
  readonly pillBg: string;
  readonly pillText: string;
  readonly Icon: React.ComponentType<{ className?: string }>;
}

function getTagConfig(tag: InsightTag): TagConfig {
  switch (tag) {
    case 'strength':
      return {
        label: 'STRENGTH',
        borderColor: 'border-l-green',
        pillBg: 'bg-green/15',
        pillText: 'text-green-dark',
        Icon: Shield,
      };
    case 'improve':
      return {
        label: 'IMPROVE',
        borderColor: 'border-l-amber',
        pillBg: 'bg-amber/15',
        pillText: 'text-amber-dark',
        Icon: ArrowUpCircle,
      };
    case 'risk':
      return {
        label: 'RISK',
        borderColor: 'border-l-red',
        pillBg: 'bg-red/15',
        pillText: 'text-red-dark',
        Icon: AlertTriangle,
      };
    case 'pattern':
      return {
        label: 'PATTERN',
        borderColor: 'border-l-blue',
        pillBg: 'bg-blue/15',
        pillText: 'text-blue-dark',
        Icon: Lightbulb,
      };
  }
}

export function InsightCard({ insight }: InsightCardProps) {
  const config = getTagConfig(insight.tag);
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    const text = `${insight.headline}\n${insight.dataPoint}\n${insight.recommendation}`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [insight]);

  return (
    <div
      className={`bg-card rounded-xl p-5 border border-ink/10 ${config.borderColor} border-l-4 relative`}
    >
      {/* Copy button */}
      <button
        onClick={handleCopy}
        className="absolute top-4 right-4 p-1.5 rounded-md text-ink-light/50 hover:text-ink hover:bg-ink/5 transition-colors"
        aria-label="Copy insight"
      >
        {copied ? (
          <Check className="w-4 h-4 text-green-dark" />
        ) : (
          <ClipboardCopy className="w-4 h-4" />
        )}
      </button>

      <span
        className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${config.pillBg} ${config.pillText} mb-3`}
      >
        <config.Icon className="w-3.5 h-3.5" />
        {config.label}
      </span>
      <h4 className="text-lg font-bold text-ink mb-2 pr-8">{insight.headline}</h4>
      <p className="text-sm text-ink-light mb-3">{insight.dataPoint}</p>
      <p className="text-sm text-ink-light italic flex items-start gap-1.5">
        <ArrowRight className="w-4 h-4 shrink-0 mt-0.5" /> {insight.recommendation}
      </p>
    </div>
  );
}
