import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { PRE_LAUNCH } from '@/src/config/featureFlags';
import { track } from '@/src/lib/analytics';

export function StickyBottomBar() {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  const handleScroll = useCallback(() => {
    // Hide when hero section CTA or final CTA is visible
    const heroSection = document.getElementById('hero-cta-area');
    const finalSection = document.getElementById('final-cta');

    const isHeroVisible = isElementInViewport(heroSection);
    const isFinalVisible = isElementInViewport(finalSection);

    setVisible(!isHeroVisible && !isFinalVisible);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      () => handleScroll(),
      { threshold: 0.1 }
    );

    const heroSection = document.getElementById('hero-cta-area');
    const finalSection = document.getElementById('final-cta');

    if (heroSection) observer.observe(heroSection);
    if (finalSection) observer.observe(finalSection);

    return () => observer.disconnect();
  }, [handleScroll]);

  function handleClick() {
    track('sticky_bar_clicked');
    if (PRE_LAUNCH) {
      // Scroll to hero CTA area
      const heroCta = document.getElementById('hero-cta-area');
      heroCta?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/analyze');
    }
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed bottom-0 inset-x-0 z-50 lg:hidden"
        >
          <div className="bg-warm-bg/80 backdrop-blur-xl border-t border-ink/10 px-4 py-3 safe-area-inset-bottom">
            <p className="text-xs text-ink-light text-center mb-1.5">Free &mdash; no account needed</p>
            <button
              onClick={handleClick}
              className="w-full bg-ink text-warm-bg py-3.5 rounded-full font-medium text-sm hover:bg-ink/90 transition-colors"
              aria-label={PRE_LAUNCH ? 'Join Waitlist' : 'Analyze Free'}
            >
              {PRE_LAUNCH ? <>Join Waitlist <ArrowRight className="w-4 h-4 inline ml-1" /></> : <>Analyze Free <ArrowRight className="w-4 h-4 inline ml-1" /></>}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function isElementInViewport(el: HTMLElement | null): boolean {
  if (!el) return false;
  const rect = el.getBoundingClientRect();
  return (
    rect.top < window.innerHeight &&
    rect.bottom > 0
  );
}
