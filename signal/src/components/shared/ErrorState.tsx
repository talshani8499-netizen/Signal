import { AlertTriangle } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface ErrorStateProps {
  readonly title?: string;
  readonly message: string;
  readonly retryAction?: () => void;
  readonly icon?: LucideIcon;
}

export default function ErrorState({
  title = "Something went wrong",
  message,
  retryAction,
  icon: Icon = AlertTriangle,
}: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-red/20 bg-red/5 p-12 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red/10">
        <Icon className="h-7 w-7 text-red-dark" />
      </div>
      <h3 className="mb-2 text-lg font-semibold text-ink">{title}</h3>
      <p className="mb-6 max-w-sm text-sm text-ink-light">{message}</p>
      {retryAction && (
        <button
          onClick={retryAction}
          className="cursor-pointer rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-warm-bg transition-colors hover:bg-ink/90"
        >
          Try again
        </button>
      )}
    </div>
  );
}
