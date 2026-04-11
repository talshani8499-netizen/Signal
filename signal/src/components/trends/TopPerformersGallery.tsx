import { useRef, useState, useCallback, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { TopPerformerCard } from './TopPerformerCard';
import type { TrendReel } from '@/src/types/Trend';

interface TopPerformersGalleryProps {
  readonly reels: readonly TrendReel[];
}

export function TopPerformersGallery({ reels }: TopPerformersGalleryProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener('scroll', updateScrollState, { passive: true });
    return () => el.removeEventListener('scroll', updateScrollState);
  }, [updateScrollState]);

  const scroll = useCallback((direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'left' ? -240 : 240;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  }, []);

  return (
    <div className="relative">
      {canScrollLeft && (
        <button
          type="button"
          onClick={() => scroll('left')}
          className="absolute -left-3 top-1/2 z-10 hidden -translate-y-1/2 cursor-pointer rounded-full border border-ink/10 bg-card p-2 shadow-md transition-colors hover:bg-ink/5 md:flex"
          aria-label="Scroll left"
        >
          <ChevronLeft className="h-5 w-5 text-ink" />
        </button>
      )}

      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-2 scrollbar-none"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {reels.map((reel) => (
          <TopPerformerCard key={reel.id} reel={reel} />
        ))}
      </div>

      {canScrollRight && (
        <button
          type="button"
          onClick={() => scroll('right')}
          className={cn(
            'absolute -right-3 top-1/2 z-10 hidden -translate-y-1/2 cursor-pointer rounded-full border border-ink/10 bg-card p-2 shadow-md transition-colors hover:bg-ink/5 md:flex'
          )}
          aria-label="Scroll right"
        >
          <ChevronRight className="h-5 w-5 text-ink" />
        </button>
      )}
    </div>
  );
}
