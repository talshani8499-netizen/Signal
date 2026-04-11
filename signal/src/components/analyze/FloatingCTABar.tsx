import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useUser } from '@/src/contexts/UserContext';

export function FloatingCTABar() {
  const [isDismissed, setIsDismissed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const { isPro } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    function handleScroll() {
      setIsVisible(window.scrollY > 400);
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isDismissed) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-warm-bg/90 backdrop-blur-xl border-t border-ink/10 px-4 pt-3 pb-[env(safe-area-inset-bottom)]"
        >
          <div className="relative flex items-center justify-center pb-3">
            <button
              onClick={() => setIsDismissed(true)}
              className="absolute top-0 right-0 p-1 text-ink-light hover:text-ink transition-colors"
              aria-label="Dismiss"
            >
              <X className="w-4 h-4" />
            </button>

            {isPro ? (
              <button
                onClick={() => navigate('/ideas')}
                className="w-full max-w-sm bg-ink text-warm-bg rounded-full py-3 font-semibold hover:bg-ink/90 transition-colors text-sm"
              >
                Create New Idea <ArrowRight className="w-4 h-4 inline ml-1" />
              </button>
            ) : (
              <button
                onClick={() => navigate('/ideas')}
                className="w-full max-w-sm bg-ink text-warm-bg rounded-full py-3 font-semibold hover:bg-ink/90 transition-colors text-sm"
              >
                Build My Next Reel <ArrowRight className="w-4 h-4 inline ml-1" />
              </button>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
