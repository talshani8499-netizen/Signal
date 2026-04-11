import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface BentoGridProps {
  readonly children: ReactNode;
  readonly className?: string;
}

export function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div className={cn('grid grid-cols-3 gap-4', className)}>
      {children}
    </div>
  );
}

interface BentoCardProps {
  readonly name?: string;
  readonly description?: string;
  readonly icon?: ReactNode;
  readonly cta?: string;
  readonly href?: string;
  readonly className?: string;
  readonly background?: ReactNode;
  readonly children?: ReactNode;
  readonly noPadding?: boolean;
}

export function BentoCard({
  name,
  description,
  icon,
  cta,
  href,
  className,
  background,
  children,
  noPadding,
}: BentoCardProps) {
  const hasFooter = name || description || cta;

  return (
    <div
      className={cn(
        'group relative flex flex-col overflow-hidden rounded-xl border border-ink/10 bg-card shadow-sm',
        'transition-all duration-300 ease-out',
        'hover:shadow-md hover:-translate-y-0.5',
        className
      )}
    >
      {background && (
        <div className="absolute inset-0 transition-opacity duration-300 [mask-image:linear-gradient(to_top,transparent_20%,#000_100%)]">
          {background}
        </div>
      )}

      <div className={cn('relative z-10 flex h-full flex-col', noPadding ? '' : 'p-4')}>
        {children && <div className="flex-1">{children}</div>}
        {!children && <div className="flex-1" />}

        {hasFooter && (
          <div className={children ? 'mt-auto' : ''}>
            {icon && (
              <div className="mb-2 text-ink-light transition-colors group-hover:text-ink">
                {icon}
              </div>
            )}
            {name && <h3 className="text-sm font-semibold text-ink">{name}</h3>}
            {description && (
              <p className="mt-0.5 text-xs text-ink-light leading-snug">{description}</p>
            )}
            {cta && href && (
              <a
                href={href}
                className="mt-2 text-xs font-medium text-lilac-dark flex items-center gap-1 opacity-0 translate-y-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-y-0"
              >
                {cta}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
