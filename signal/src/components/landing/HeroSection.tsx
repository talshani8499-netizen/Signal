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
      transition={{ duration: 0.5, delay: 0.6, type: 'spring', bounce: 0.3 }}
      onSubmit={handleSubmit}
      className="w-full max-w-2xl mx-auto"
    >
      <div className="flex flex-col sm:flex-row gap-3">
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
          className="bg-ink text-warm-bg px-8 py-4 rounded-2xl font-medium hover:bg-ink/90 transition-colors whitespace-nowrap shadow-sm"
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
            transition={{ duration: 0.5, delay: 0 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
          >
            Your next viral reel is
          </motion.h1>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
          >
            one analysis away.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            className="text-lg text-ink-light max-w-xl mx-auto"
          >
            Stop posting blind. Start posting what actually wins.
          </motion.p>
        </div>

        {/* CTA area */}
        {PRE_LAUNCH ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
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
          transition={{ duration: 0.4, delay: 0.9 }}
          className="text-sm text-ink-light"
        >
          {trustLine}
        </motion.p>

        {/* Social proof */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 1.1 }}
          className="flex justify-center"
        >
          <AvatarRow count={socialProofText} />
        </motion.div>
      </div>
    </section>
  );
}
