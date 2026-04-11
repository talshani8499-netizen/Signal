import { cn } from '@/lib/utils';

interface PillOption {
  readonly value: string;
  readonly label: string;
  readonly icon?: string;
}

interface PillSelectorProps {
  readonly options: readonly PillOption[];
  readonly selected: readonly string[];
  readonly onSelect: (value: string) => void;
  readonly multiSelect?: boolean;
}

export function PillSelector({
  options,
  selected,
  onSelect,
  multiSelect = false,
}: PillSelectorProps) {
  const handleSelect = (value: string) => {
    onSelect(value);
  };

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const isSelected = selected.includes(option.value);

        return (
          <button
            key={option.value}
            type="button"
            onClick={() => handleSelect(option.value)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors',
              isSelected
                ? 'bg-lilac text-lilac-dark'
                : 'border border-ink/15 bg-transparent text-ink-light hover:border-ink/30'
            )}
          >
            {option.icon && <span>{option.icon}</span>}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
}
