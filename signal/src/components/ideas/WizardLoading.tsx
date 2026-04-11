import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Loader2 } from 'lucide-react';

const LOADING_MESSAGES = [
  'Analyzing top performers in your niche...',
  'Finding trending hooks...',
  'Crafting your unique angle...',
  'Building your blueprint...',
] as const;

interface WizardLoadingProps {
  readonly onComplete: () => void;
}

export function WizardLoading({ onComplete }: WizardLoadingProps) {
  const [messageIndex, setMessageIndex] = useState(0);

  useEffect(() => {
    const messageInterval = setInterval(() => {
      setMessageIndex((prev) => {
        const next = prev + 1;
        if (next >= LOADING_MESSAGES.length) {
          clearInterval(messageInterval);
          return prev;
        }
        return next;
      });
    }, 900);

    const completeTimeout = setTimeout(() => {
      onComplete();
    }, 3600);

    return () => {
      clearInterval(messageInterval);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      className="mx-auto flex max-w-lg flex-col items-center justify-center px-4 py-20"
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        className="mb-8"
      >
        <Loader2 className="h-10 w-10 text-lilac-dark" />
      </motion.div>

      <AnimatePresence mode="wait">
        <motion.p
          key={messageIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="text-center text-sm font-medium text-ink-light"
        >
          {LOADING_MESSAGES[messageIndex]}
        </motion.p>
      </AnimatePresence>

      {/* Progress dots */}
      <div className="mt-8 flex gap-2">
        {LOADING_MESSAGES.map((_, i) => (
          <motion.div
            key={i}
            className="h-2 w-2 rounded-full"
            animate={{
              backgroundColor:
                i <= messageIndex
                  ? 'var(--color-lilac-dark)'
                  : 'var(--color-ink-light)',
              scale: i === messageIndex ? 1.3 : 1,
              opacity: i <= messageIndex ? 1 : 0.3,
            }}
            transition={{ duration: 0.3 }}
          />
        ))}
      </div>
    </motion.div>
  );
}
