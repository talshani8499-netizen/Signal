import { useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { PRE_LAUNCH } from '@/src/config/featureFlags';
import { DualCTA } from '@/src/components/prelaunch/DualCTA';
import { track } from '@/src/lib/analytics';

const AVATAR_SEEDS = ['Aneka', 'Felix', 'Sasha', 'Buster', 'Nala', 'Mimi'];

function AvatarRow({ count }: { readonly count: string }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex -space-x-2">
        {AVATAR_SEEDS.map((seed) => (
          <img
            key={seed}
            src={`https://api.dicebear.com/9.x/avataaars/svg?seed=${seed}`}
            alt=""
            className="w-8 h-8 rounded-full border-2 border-warm-bg bg-lilac/30"
          />
        ))}
      </div>
      <span className="text-sm text-ink-light">{count}</span>
    </div>
  );
}

function LiveHeroInput() {
  const navigate = useNavigate();
  const [url, setUrl] = useState('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    track('hero_analyze_clicked', { url });
    navigate(`/analyze?url=${encodeURIComponent(url.trim())}`);
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.15, type: 'spring', bounce: 0.3 }}
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row gap-3 rounded-2xl transition-shadow focus-within:shadow-[0_0_0_3px_rgba(168,85,247,0.15)]">
        <input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onFocus={() => track('hero_input_focused')}
          placeholder="Paste your Instagram, TikTok, or YouTube link"
          aria-label="Paste your reel URL"
          className="flex-1 px-5 py-4 rounded-2xl border border-ink/10 bg-card text-ink placeholder:text-ink-light/60 shadow-sm focus:outline-none transition-shadow text-base"
        />
        <button
          type="submit"
          className="px-8 py-4 rounded-2xl font-semibold text-white hover:opacity-90 transition-colors whitespace-nowrap shadow-sm"
          style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}
        >
          Analyze
        </button>
      </div>
    </motion.form>
  );
}

export function HeroSection() {
  const trustLine = PRE_LAUNCH
    ? 'Launching soon \u00b7 847 creators already on the waitlist'
    : 'Free \u00b7 No account needed \u00b7 Results in 30 seconds';

  const socialProofText = PRE_LAUNCH
    ? '847 creators on the waitlist'
    : '1,200+ creators already analyzing';

  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center space-y-10">
        {/* Headline */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0 }}
            className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl tracking-tight leading-tight"
          >
            Stop posting blind.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
            className="text-lg text-ink-light max-w-xl mx-auto"
          >
            See what actually wins in your niche. 14,000+ reels analyzed.
          </motion.p>
        </div>

        {/* CTA area */}
        {PRE_LAUNCH ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.15 }}
          >
            <DualCTA variant="hero" />
          </motion.div>
        ) : (
          <LiveHeroInput />
        )}

        {/* Trust line */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="text-sm text-ink-light"
        >
          {trustLine}
        </motion.p>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="flex justify-center"
        >
          <AvatarRow count={socialProofText} />
        </motion.div>
      </div>
    </section>
  );
}
