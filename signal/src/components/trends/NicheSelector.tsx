import { Filter } from 'lucide-react';
import type { NicheType } from '@/src/types/User';

type NicheOption = 'all' | NicheType;

interface NicheSelectorProps {
  readonly selected: NicheOption;
  readonly onSelect: (niche: NicheOption) => void;
}

const nicheOptions: readonly { readonly value: NicheOption; readonly label: string }[] = [
  { value: 'all', label: 'All Niches' },
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'beauty', label: 'Beauty' },
  { value: 'fitness', label: 'Fitness' },
  { value: 'food', label: 'Food' },
  { value: 'real-estate', label: 'Real Estate' },
] as const;

export type { NicheOption };

export function NicheSelector({ selected, onSelect }: NicheSelectorProps) {
  return (
    <div className="relative inline-flex items-center gap-2">
      <Filter className="h-4 w-4 text-ink-light" />
      <select
        value={selected}
        onChange={(e) => onSelect(e.target.value as NicheOption)}
        aria-label="Filter by niche"
        className="cursor-pointer appearance-none rounded-lg border border-ink/10 bg-card px-3 py-2 pr-8 text-sm font-medium text-ink shadow-sm transition-colors hover:border-ink/20 focus:border-lilac-dark focus:outline-none"
      >
        {nicheOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
