import { cn } from '@/lib/utils';

interface SignalLogoProps {
  readonly size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  readonly className?: string;
}

const sizes = {
  xs: 'w-5 h-5',
  sm: 'w-7 h-7',
  md: 'w-8 h-8',
  lg: 'w-10 h-10',
  xl: 'w-16 h-16',
} as const;

export function SignalLogo({ size = 'md', className }: SignalLogoProps) {
  return (
    <svg
      viewBox="0 0 100 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn(sizes[size], className)}
      aria-label="Signal logo"
    >
      <defs>
        <linearGradient id="signal-wave-gradient" x1="0%" y1="50%" x2="100%" y2="50%">
          <stop offset="0%" stopColor="#7C3AED" />
          <stop offset="30%" stopColor="#EC4899" />
          <stop offset="60%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      <path
        d="M2 65 C12 65, 18 55, 25 40 C32 25, 38 15, 48 15 C58 15, 62 35, 68 50 C74 65, 78 55, 82 35 C86 15, 90 5, 98 5"
        stroke="url(#signal-wave-gradient)"
        strokeWidth="10"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Boxed version with background — for nav bars and sidebar */
export function SignalLogoBox({ size = 'md', className }: SignalLogoProps) {
  const boxSizes = {
    xs: 'w-6 h-6',
    sm: 'w-7 h-7',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
    xl: 'w-14 h-14',
  };

  const innerSizes = {
    xs: 'w-4 h-4',
    sm: 'w-5 h-5',
    md: 'w-5 h-5',
    lg: 'w-7 h-7',
    xl: 'w-10 h-10',
  };

  return (
    <div className={cn(
      'rounded-lg bg-ink flex items-center justify-center shrink-0',
      boxSizes[size],
      className
    )}>
      <SignalLogo size={size} className={cn(innerSizes[size], 'brightness-150')} />
    </div>
  );
}
