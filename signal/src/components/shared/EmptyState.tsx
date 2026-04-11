import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

interface EmptyStateProps {
  readonly icon: LucideIcon;
  readonly heading: string;
  readonly description: string;
  readonly action?: ReactNode;
}

export default function EmptyState({
  icon: Icon,
  heading,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-ink/10 bg-card p-12 text-center shadow-sm">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-lilac/30">
        <Icon className="h-7 w-7 text-lilac-dark" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-ink">{heading}</h3>
      <p className="mb-6 max-w-sm text-sm text-ink-light">{description}</p>
      {action}
    </div>
  );
}
