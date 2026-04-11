import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

const variants = {
  default: "bg-card border-ink/10 shadow-sm",
  elevated: "bg-card border-ink/10 shadow-md",
  highlighted: "bg-card border-brand/40 shadow-sm",
  interactive:
    "bg-card border-ink/10 shadow-sm cursor-pointer transition-all hover:-translate-y-0.5 hover:shadow-md",
} as const;

interface SignalCardProps {
  readonly variant?: keyof typeof variants;
  readonly className?: string;
  readonly children: ReactNode;
  readonly onClick?: () => void;
}

export default function SignalCard({
  variant = "default",
  className,
  children,
  onClick,
}: SignalCardProps) {
  return (
    <div
      className={cn("rounded-2xl border p-6", variants[variant], className)}
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {children}
    </div>
  );
}
