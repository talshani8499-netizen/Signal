import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Check, ChevronDown } from 'lucide-react';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';
import { useInView } from '@/src/hooks/useInView';
import { track } from '@/src/lib/analytics';

const FREE_FEATURES = [
  '2 free analyses',
  'Winner / loser comparison',
  'AI insights',
] as const;

const PRO_FEATURES = [
  'Unlimited analyses',
  'Full insights & patterns \u2014 see exactly what top 5% creators do differently',
  'Video Ideas Board \u2014 never run out of winning content ideas',
  'Niche trends dashboard \u2014 spot what\u2019s rising before competitors',
  'Analysis history \u2014 track your growth over time',
] as const;

const FAQS = [
  {
    question: 'What niches are supported?',
    answer:
      'E-commerce, Fitness, Beauty, Food, and Real Estate \u2014 with more launching every month based on community demand.',
  },
  {
    question: 'How is this different from Opus Clip / virality tools?',
    answer:
      "We don't give you a score. We show you real reels in your niche that look like yours \u2014 the ones that went viral and the ones that didn't \u2014 and let you see exactly what the winners did differently.",
  },
  {
    question: 'Is my content private?',
    answer:
      'Yes. We analyze your link to extract visual and audio patterns, but we never store your video content. Your analysis is yours alone.',
  },
] as const;

function PricingCard({
  title,
  price,
  features,
  ctaLabel,
  highlighted,
  note,
  onCTAClick,
}: {
  readonly title: string;
  readonly price: string;
  readonly features: readonly string[];
  readonly ctaLabel: string;
  readonly highlighted?: boolean;
  readonly note?: string;
  readonly onCTAClick: () => void;
}) {
  return (
    <div
      className={`bg-card rounded-2xl border shadow-sm p-8 flex flex-col gap-6 relative ${
        highlighted
          ? 'border-2 border-lilac-dark/40 shadow-md'
          : 'border-ink/10'
      }`}
      style={highlighted ? { boxShadow: '0 0 40px rgba(168, 85, 247, 0.06)' } : undefined}
    >
      {highlighted && (
        <div
          className="absolute top-0 right-0 text-white text-xs font-semibold px-3 py-1 rounded-bl-xl rounded-tr-2xl"
          style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}
        >
          POPULAR
        </div>
      )}

      <div className="space-y-1">
        <h3 className="font-heading text-xl font-semibold">{title}</h3>
        <p className="font-mono text-3xl font-bold">{price}</p>
      </div>

      <ul className="space-y-3 flex-1">
        {features.map((feature) => (
          <li key={feature} className="flex items-start gap-2 text-sm">
            <Check className="w-4 h-4 text-green-dark mt-0.5 shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <InteractiveHoverButton onClick={onCTAClick} className={highlighted ? 'bg-lilac text-ink' : ''}>
        {ctaLabel}
      </InteractiveHoverButton>

      {note && <p className="text-xs text-ink-light text-center">{note}</p>}
    </div>
  );
}

function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  function toggle(index: number) {
    const nextIndex = openIndex === index ? null : index;
    setOpenIndex(nextIndex);
    if (nextIndex !== null) {
      track('faq_expanded', { question: FAQS[nextIndex].question });
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-3">
      {FAQS.map((faq, i) => (
        <div
          key={faq.question}
          className="bg-card rounded-2xl border border-ink/10 overflow-hidden"
        >
          <button
            onClick={() => toggle(i)}
            className="w-full flex items-center justify-between px-6 py-4 text-left"
          >
            <span className="font-medium text-sm">{faq.question}</span>
            <ChevronDown
              className={`w-4 h-4 text-ink-light transition-transform ${
                openIndex === i ? 'rotate-180' : ''
              }`}
            />
          </button>
          {openIndex === i && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="px-6 pb-4"
            >
              <p className="text-sm text-ink-light">{faq.answer}</p>
            </motion.div>
          )}
        </div>
      ))}
    </div>
  );
}

export function PricingSection() {
  const navigate = useNavigate();
  const [ref, isInView] = useInView({ threshold: 0.1 });
  const [tracked, setTracked] = useState(false);

  useEffect(() => {
    if (isInView && !tracked) {
      track('pricing_viewed');
      setTracked(true);
    }
  }, [isInView, tracked]);

  return (
    <section ref={ref} id="pricing" className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-heading text-4xl md:text-5xl font-bold text-center max-w-2xl mx-auto leading-tight"
        >
          Start free. Grow faster. Go Pro when you're ready.
        </motion.h2>

        {/* Pricing cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto"
        >
          <PricingCard
            title="Free"
            price="$0"
            features={[...FREE_FEATURES]}
            ctaLabel="Analyze Your First Reel \u2014 Free"
            note="No credit card required"
            onCTAClick={() => {
              track('cta_clicked', { section: 'pricing', plan: 'free' });
              navigate('/analyze');
            }}
          />
          <PricingCard
            title="Pro"
            price="$9.99/mo"
            features={[...PRO_FEATURES]}
            ctaLabel="Go Pro \u2014 $9.99/month"
            highlighted
            note="One brand deal pays for 3 years."
            onCTAClick={() => {
              track('cta_clicked', { section: 'pricing', plan: 'pro' });
              navigate('/auth?context=paywall');
            }}
          />
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <FAQ />
        </motion.div>
      </div>
    </section>
  );
}
