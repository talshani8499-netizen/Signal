import { cn } from "@/lib/utils";
import type { InputHTMLAttributes } from "react";

const sizeVariants = {
  default: "h-12 px-4 py-3 text-sm",
  large: "h-16 md:h-20 px-5 py-4 text-base",
} as const;

interface SignalInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  readonly size?: keyof typeof sizeVariants;
  readonly error?: string;
  readonly icon?: React.ReactNode;
}

export default function SignalInput({
  size = "default",
  error,
  icon,
  className,
  ...props
}: SignalInputProps) {
  return (
    <div className="w-full">
      <div className="relative">
        {icon && (
          <div className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-light">
            {icon}
          </div>
        )}
        <input
          className={cn(
            "w-full rounded-xl border border-ink/10 bg-warm-bg text-ink transition-colors",
            "placeholder:text-ink-light/60",
            "focus:outline-none focus:border-lilac-dark/40",
            error && "border-red-dark/40",
            icon && "pl-11",
            sizeVariants[size],
            className
          )}
          {...props}
        />
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-red-dark">{error}</p>
      )}
    </div>
  );
}
