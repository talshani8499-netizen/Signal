import { cn } from '@/lib/utils';
import type { NicheType } from '@/src/types/User';

interface NicheBadgeProps {
  readonly niche: NicheType;
}

const nicheMap: Record<NicheType, { emoji: string; label: string }> = {
  ecommerce: { emoji: '\u{1F6CD}\uFE0F', label: 'E-commerce' },
  fitness: { emoji: '\u{1F4AA}', label: 'Fitness' },
  beauty: { emoji: '\u{1F484}', label: 'Beauty' },
  food: { emoji: '\u{1F373}', label: 'Food' },
  'real-estate': { emoji: '\u{1F3E0}', label: 'Real Estate' },
};

export function NicheBadge({ niche }: NicheBadgeProps) {
  const { emoji, label } = nicheMap[niche];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-3 py-1',
        'text-sm font-medium text-ink-light',
        'bg-ink/5 border border-ink/10'
      )}
    >
      <span>{emoji}</span>
      <span>{label}</span>
    </span>
  );
}
