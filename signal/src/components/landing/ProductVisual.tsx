import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Clapperboard } from 'lucide-react';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';
import { PRE_LAUNCH } from '@/src/config/featureFlags';
import { DualCTA } from '@/src/components/prelaunch/DualCTA';
import { useInView } from '@/src/hooks/useInView';
import { track } from '@/src/lib/analytics';

function MockAnalysisCard() {
  return (
    <div className="bg-card rounded-2xl border border-ink/10 shadow-lg p-6 md:p-8 space-y-6 relative">
      {/* Reel preview area */}
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="w-full sm:w-48 h-64 sm:h-auto bg-ink/5 rounded-xl flex items-center justify-center relative shrink-0">
          <Clapperboard className="w-10 h-10 text-ink-light" />
          <div className="absolute top-3 left-3 bg-lilac text-lilac-dark text-xs font-semibold px-2 py-1 rounded-full">
            E-commerce
          </div>
        </div>

        <div className="flex-1 space-y-5">
          {/* Verdict */}
          <div className="space-y-2">
            <p className="text-sm text-ink-light font-medium">Verdict</p>
            <div className="bg-green/10 border border-green/20 rounded-xl px-4 py-3">
              <p className="font-heading font-bold text-green-dark">
                This reel has winner DNA &mdash; Top 18%
              </p>
            </div>
          </div>

          {/* Distribution bar */}
          <div className="space-y-2">
            <p className="text-sm text-ink-light font-medium">
              Performance distribution
            </p>
            <DistributionBar />
          </div>

          {/* Winner thumbnails */}
          <div className="space-y-2">
            <p className="text-sm text-ink-light font-medium">
              Similar winners in your niche
            </p>
            <div className="flex gap-2">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="w-16 h-20 bg-ink/5 rounded-lg flex items-center justify-center text-xs text-ink-light"
                >
                  #{n}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Insight card */}
      <div className="bg-lilac/20 border border-lilac/40 rounded-xl p-4 space-y-1">
        <p className="text-xs font-semibold text-lilac-dark uppercase tracking-wide">
          Key Insight
        </p>
        <p className="text-sm text-ink">
          33% of winners in your niche use text overlay in the first 1.5 seconds.
          Your reel doesn't. Adding a hook line could move you from top 18% to
          top 8%.
        </p>
      </div>

      {/* Annotation callouts */}
      <AnnotationBubble
        label="Real reels, not scores"
        className="hidden md:block absolute -right-4 top-20 rotate-2"
      />
      <AnnotationBubble
        label="Specific, actionable"
        className="hidden md:block absolute -left-4 bottom-24 -rotate-2"
      />
    </div>
  );
}

function DistributionBar() {
  return (
    <div className="w-full h-6 rounded-full bg-ink/5 overflow-hidden flex">
      <div className="h-full bg-red/40 w-[15%]" />
      <div className="h-full bg-amber/40 w-[25%]" />
      <div className="h-full bg-green/40 w-[42%]" />
      <div className="h-full bg-green-dark/50 w-[18%] relative">
        <div className="absolute right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-green-dark rounded-full ring-2 ring-card" />
      </div>
    </div>
  );
}

function AnnotationBubble({
  label,
  className,
}: {
  readonly label: string;
  readonly className?: string;
}) {
  return (
    <div
      className={`bg-ink text-warm-bg text-xs font-medium px-3 py-1.5 rounded-full shadow-md ${className ?? ''}`}
    >
      {label}
    </div>
  );
}

export function ProductVisual() {
  const navigate = useNavigate();
  const [ref, isInView] = useInView({ threshold: 0.1 });

  function handleCTAClick() {
    track('cta_clicked', { section: 'product_visual' });
    if (!PRE_LAUNCH) {
      navigate('/analyze');
    }
  }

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
          This is what you get in 30 seconds.
        </motion.h2>

        {/* Mock card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <MockAnalysisCard />
        </motion.div>

        {/* Sub-copy */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.5 }}
          className="text-center text-ink-light text-lg max-w-xl mx-auto"
        >
          Not a score. Not a guess. Real reels. Real data. Real answers.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="flex justify-center"
        >
          {PRE_LAUNCH ? (
            <DualCTA variant="inline" />
          ) : (
            <InteractiveHoverButton onClick={handleCTAClick}>
              See Your Results &mdash; Analyze Free
            </InteractiveHoverButton>
          )}
        </motion.div>
      </div>
    </section>
  );
}
