import { cn } from '@/lib/utils';

interface PercentileBadgeProps {
  readonly percentile: number;
  readonly size?: 'sm' | 'md' | 'lg';
}

const sizeClasses = {
  sm: 'text-xs px-2 py-0.5',
  md: 'text-sm px-3 py-1',
  lg: 'text-base px-4 py-1.5',
} as const;

function getPercentileColor(percentile: number): string {
  if (percentile >= 80) return 'bg-green text-white';
  if (percentile <= 20) return 'bg-red text-white';
  return 'bg-amber text-white';
}

function getLabel(percentile: number): string {
  if (percentile >= 50) return `Top ${100 - percentile}%`;
  return `Bottom ${percentile}%`;
}

export function PercentileBadge({ percentile, size = 'md' }: PercentileBadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full font-medium',
        sizeClasses[size],
        getPercentileColor(percentile)
      )}
    >
      {getLabel(percentile)}
    </span>
  );
}
