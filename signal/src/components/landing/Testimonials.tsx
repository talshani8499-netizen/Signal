import { motion } from 'motion/react';
import { useInView } from '@/src/hooks/useInView';

interface Testimonial {
  readonly handle: string;
  readonly niche: string;
  readonly followers: string;
  readonly platform: 'IG' | 'TT';
  readonly quote: string;
  readonly growth: string;
  readonly metric?: string;
}

const FEATURED: Testimonial = {
  handle: '@shopwithsarah',
  niche: 'E-commerce',
  followers: '34K followers',
  platform: 'IG',
  quote:
    "I was stuck at 8K for six months. Signal showed me that every viral reel in my niche had a product close-up in the first 2 seconds \u2014 mine didn't. Changed that one thing. Three months later, I'm at 34K.",
  growth: '8K \u2192 34K in 3 months',
  metric: 'Like rate: 1.8% \u2192 7.2%',
};

const SECONDARY: readonly Testimonial[] = [
  {
    handle: '@fitcoach_mike',
    niche: 'Fitness',
    followers: '22K followers',
    platform: 'IG',
    quote:
      'My content was 40 seconds when winners average 18. Signal made that obvious. Cut my reels in half, engagement tripled.',
    growth: '5K \u2192 22K in 8 weeks',
  },
  {
    handle: '@beautybylayla',
    niche: 'Beauty',
    followers: '41K followers',
    platform: 'TT',
    quote:
      "I finally understand what makes MY niche tick. It's not what the gurus say \u2014 it's what the data shows.",
    growth: '12K \u2192 41K in 4 months',
  },
  {
    handle: '@realestatejosh',
    niche: 'Real Estate',
    followers: '18K followers',
    platform: 'IG',
    quote:
      'One brand deal paid for 5 years of Signal Pro. Should have started analyzing months ago.',
    growth: '$4,500 brand deal after 6 weeks',
  },
] as const;

function PlatformBadge({ platform }: { readonly platform: 'IG' | 'TT' }) {
  return (
    <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-ink/10 text-[10px] font-bold text-ink-light leading-none">
      {platform}
    </span>
  );
}

function FeaturedCard({ testimonial }: { readonly testimonial: Testimonial }) {
  return (
    <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-8 space-y-5">
      <div className="flex items-center gap-4">
        <div className="relative">
          <img
            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${testimonial.handle}`}
            alt=""
            className="w-14 h-14 rounded-full bg-lilac/30"
          />
          <div className="absolute -bottom-0.5 -right-0.5">
            <PlatformBadge platform={testimonial.platform} />
          </div>
        </div>
        <div>
          <p className="font-semibold">{testimonial.handle}</p>
          <p className="text-xs text-ink-light">{testimonial.followers}</p>
          <p className="text-sm text-ink-light">
            {testimonial.niche}
          </p>
        </div>
      </div>

      <blockquote className="text-lg leading-relaxed text-ink/90 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className="flex flex-wrap items-center gap-3">
        <span className="text-2xl font-heading font-bold text-green-dark">
          {testimonial.growth}
        </span>
        {testimonial.metric && (
          <span className="text-sm text-ink-light">
            {testimonial.metric}
          </span>
        )}
      </div>
    </div>
  );
}

function SmallCard({ testimonial }: { readonly testimonial: Testimonial }) {
  return (
    <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-6 space-y-4 min-w-[280px] md:min-w-0">
      <div className="flex items-center gap-3">
        <div className="relative">
          <img
            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${testimonial.handle}`}
            alt=""
            className="w-10 h-10 rounded-full bg-lilac/30"
          />
          <div className="absolute -bottom-0.5 -right-0.5">
            <PlatformBadge platform={testimonial.platform} />
          </div>
        </div>
        <div>
          <p className="font-semibold text-sm">{testimonial.handle}</p>
          <p className="text-xs text-ink-light">{testimonial.niche} &middot; {testimonial.followers}</p>
        </div>
      </div>

      <p className="text-sm text-ink/90 italic">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <span className="inline-block text-2xl font-heading font-bold text-green-dark">
        {testimonial.growth}
      </span>
    </div>
  );
}

export function Testimonials() {
  const [ref, isInView] = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-4xl md:text-5xl font-bold text-center"
        >
          Creators who stopped guessing and started growing
        </motion.h2>

        {/* Featured */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <FeaturedCard testimonial={FEATURED} />
        </motion.div>

        {/* Secondary cards — horizontal scroll on mobile, grid on desktop */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex md:grid md:grid-cols-3 gap-6 overflow-x-auto pb-2 md:pb-0 snap-x snap-mandatory md:snap-none -mx-4 px-4 md:mx-0 md:px-0"
        >
          {SECONDARY.map((t) => (
            <div key={t.handle} className="snap-start shrink-0 md:shrink">
              <SmallCard testimonial={t} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
