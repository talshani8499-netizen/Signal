import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles } from 'lucide-react';

export function TrendsStickyBar() {
  const [dismissed, setDismissed] = useState(false);
  const navigate = useNavigate();

  if (dismissed) {
    return null;
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}
        className="fixed bottom-0 left-0 right-0 z-50 border-t border-ink/10 bg-card px-4 py-3 shadow-lg lg:hidden"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-medium text-ink">
            Upgrade to Pro to unlock all trends
          </p>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => navigate('/#pricing')}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-lilac-dark px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-lilac-dark/90"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Upgrade</span>
            </button>
            <button
              type="button"
              onClick={() => setDismissed(true)}
              className="cursor-pointer rounded-full p-1.5 text-ink-light transition-colors hover:bg-ink/5 hover:text-ink"
              aria-label="Dismiss upgrade banner"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
