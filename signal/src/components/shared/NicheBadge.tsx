import React from 'react';
import { ShoppingBag, Dumbbell, Sparkles, UtensilsCrossed, Home, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { NicheType } from '@/src/types/User';

interface NicheBadgeProps {
  readonly niche: NicheType;
}

const nicheMap: Record<NicheType, { icon: LucideIcon; label: string }> = {
  ecommerce: { icon: ShoppingBag, label: 'E-commerce' },
  fitness: { icon: Dumbbell, label: 'Fitness' },
  beauty: { icon: Sparkles, label: 'Beauty' },
  food: { icon: UtensilsCrossed, label: 'Food' },
  'real-estate': { icon: Home, label: 'Real Estate' },
};

export function NicheBadge({ niche }: NicheBadgeProps) {
  const { icon: Icon, label } = nicheMap[niche];

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-3 py-1',
        'text-sm font-medium text-ink-light',
        'bg-ink/5 border border-ink/10'
      )}
    >
      <Icon className="w-3.5 h-3.5" />
      <span>{label}</span>
    </span>
  );
}
