import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Link as LinkIcon, Network, Eye } from 'lucide-react';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';
import { PRE_LAUNCH } from '@/src/config/featureFlags';
import { DualCTA } from '@/src/components/prelaunch/DualCTA';
import { useInView } from '@/src/hooks/useInView';
import { track } from '@/src/lib/analytics';

const STEPS = [
  {
    number: '1',
    icon: LinkIcon,
    title: 'Paste Your Link',
    time: '~5 sec',
    description:
      "Paste any Instagram, TikTok, or YouTube link. That's it.",
  },
  {
    number: '2',
    icon: Network,
    title: 'Signal Finds Your Twins',
    time: '~20 sec',
    description:
      "We search 14,000+ reels in your niche. We find the ones that look like yours \u2014 the winners AND the losers.",
  },
  {
    number: '3',
    icon: Eye,
    title: 'See What Winners Do Differently',
    time: 'Instant',
    description:
      'Side-by-side proof. Specific insights. Exactly what to change in your next reel.',
  },
] as const;

export function HowItWorks() {
  const navigate = useNavigate();
  const [ref, isInView] = useInView({ threshold: 0.15 });

  function handleCTAClick() {
    track('cta_clicked', { section: 'how_it_works' });
    if (!PRE_LAUNCH) {
      navigate('/analyze');
    }
  }

  return (
    <section ref={ref} className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-4xl md:text-5xl font-bold text-center"
        >
          30 seconds. 3 steps. Real answers.
        </motion.h2>

        {/* 3-step cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.15 }}
                className="bg-card rounded-2xl border border-ink/10 shadow-sm p-8 space-y-4 text-center"
              >
                <span
                  className="text-6xl md:text-7xl font-heading font-bold"
                  style={{
                    background: 'linear-gradient(135deg, #A855F7, #6366F1)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                  }}
                >
                  {step.number}
                </span>
                <div className="flex justify-center">
                  <div className="w-12 h-12 rounded-xl bg-lilac/40 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-lilac-dark" />
                  </div>
                </div>
                <h3 className="font-heading text-lg font-semibold">
                  {step.title}
                  <span className="text-xs font-medium text-lilac-dark bg-lilac/20 px-2 py-0.5 rounded-full ml-2">{step.time}</span>
                </h3>
                <p className="text-sm text-ink-light">{step.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.7 }}
          className="flex justify-center"
        >
          {PRE_LAUNCH ? (
            <DualCTA variant="inline" />
          ) : (
            <InteractiveHoverButton onClick={handleCTAClick}>
              Analyze Your First Reel &mdash; Free
            </InteractiveHoverButton>
          )}
        </motion.div>
      </div>
    </section>
  );
}
