import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { PRE_LAUNCH } from '@/src/config/featureFlags';
import { DualCTA } from '@/src/components/prelaunch/DualCTA';
import { useInView } from '@/src/hooks/useInView';
import { track } from '@/src/lib/analytics';

function FinalInput() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    track('final_cta_analyze_clicked', { url });
    navigate(`/analyze?url=${encodeURIComponent(url.trim())}`);
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="Paste your Instagram, TikTok, or YouTube link"
          aria-label="Paste your reel URL"
          className="flex-1 px-5 py-4 rounded-2xl border border-warm-bg/20 bg-warm-bg/10 text-warm-bg placeholder:text-warm-bg/50 focus:outline-none transition-shadow text-base"
        />
        <button
          type="submit"
          className="bg-warm-bg text-ink px-8 py-4 rounded-2xl font-medium hover:bg-warm-bg/90 transition-colors whitespace-nowrap"
        >
          Analyze
        </button>
      </div>
    </form>
  );
}

export function FinalCTA() {
  const [ref, isInView] = useInView({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      id="final-cta"
      className="py-20 md:py-28 bg-ink text-warm-bg"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-10 text-center">
        {/* Headline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-serif text-4xl md:text-5xl font-bold max-w-3xl mx-auto leading-tight"
        >
          Your competitors are already analyzing.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="text-lg text-warm-bg/70 max-w-xl mx-auto"
        >
          Every reel you post blind is growth left on the table.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          {PRE_LAUNCH ? <DualCTA variant="inline" /> : <FinalInput />}
        </motion.div>

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.6 }}
          className="text-sm text-warm-bg/50"
        >
          Free &middot; No account &middot; 30 seconds to answers
        </motion.p>
      </div>
    </section>
  );
}
