import { Filter, ShoppingCart, Dumbbell, Sparkles, UtensilsCrossed, Building2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { NicheType } from '@/src/types/User';
import { cn } from '@/lib/utils';

type NicheOption = 'all' | NicheType;

interface NicheSelectorProps {
  readonly selected: NicheOption;
  readonly onSelect: (niche: NicheOption) => void;
}

const nicheOptions: readonly { readonly value: NicheOption; readonly label: string; readonly icon: LucideIcon }[] = [
  { value: 'all', label: 'All Niches', icon: Filter },
  { value: 'ecommerce', label: 'E-commerce', icon: ShoppingCart },
  { value: 'beauty', label: 'Beauty', icon: Sparkles },
  { value: 'fitness', label: 'Fitness', icon: Dumbbell },
  { value: 'food', label: 'Food', icon: UtensilsCrossed },
  { value: 'real-estate', label: 'Real Estate', icon: Building2 },
] as const;

export type { NicheOption };

export function NicheSelector({ selected, onSelect }: NicheSelectorProps) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="radiogroup" aria-label="Filter by niche">
      {nicheOptions.map((option) => {
        const Icon = option.icon;
        const isActive = selected === option.value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            onClick={() => onSelect(option.value)}
            className={cn(
              'inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors',
              isActive
                ? 'bg-ink text-warm-bg'
                : 'bg-card border border-ink/10 text-ink-light hover:border-ink/30'
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
