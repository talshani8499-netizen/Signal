import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { SignalLogo } from '@/src/components/shared/SignalLogo';

interface ProcessingStateProps {
  readonly onComplete: () => void;
}

interface StepState {
  readonly label: string;
  readonly status: 'pending' | 'active' | 'complete';
}

const STEP_LABELS = [
  'Reel fetched',
  'Generating embedding',
  'Finding similar content',
  'Generating insights',
] as const;

const MICRO_COPY = [
  'Scanning 14,000+ reels...',
  'Finding your video\'s closest twins...',
  'Separating winners from the flops...',
  'Writing insights backed by real data...',
  'Finding your content DNA...',
  'Checking what the top 5% are doing...',
  'Building your playbook...',
] as const;

function buildSteps(completedCount: number, activeIndex: number): readonly StepState[] {
  return STEP_LABELS.map((label, i) => ({
    label,
    status: i < completedCount ? 'complete' : i === activeIndex ? 'active' : 'pending',
  }));
}

export function ProcessingState({ onComplete }: ProcessingStateProps) {
  const [completedCount, setCompletedCount] = useState(1); // Step 1 starts complete
  const [microCopyIndex, setMicroCopyIndex] = useState(0);
  const hasCalledComplete = useRef(false);

  const activeIndex = completedCount < STEP_LABELS.length ? completedCount : -1;
  const steps = buildSteps(completedCount, activeIndex);

  // Progress steps through timed sequence
  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];

    // Step 2 completes at 3s
    timers.push(setTimeout(() => setCompletedCount(2), 3000));
    // Step 3 completes at 6s
    timers.push(setTimeout(() => setCompletedCount(3), 6000));
    // Step 4 completes at 8s
    timers.push(setTimeout(() => setCompletedCount(4), 8000));

    return () => {
      timers.forEach(clearTimeout);
    };
  }, []);

  // Call onComplete after all steps done
  useEffect(() => {
    if (completedCount >= STEP_LABELS.length && !hasCalledComplete.current) {
      hasCalledComplete.current = true;
      const timer = setTimeout(onComplete, 600);
      return () => clearTimeout(timer);
    }
  }, [completedCount, onComplete]);

  // Rotate micro-copy every 3s
  useEffect(() => {
    const interval = setInterval(() => {
      setMicroCopyIndex((prev) => (prev + 1) % MICRO_COPY.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const renderStepIcon = useCallback((status: StepState['status']) => {
    if (status === 'complete') {
      return <CheckCircle2 className="w-5 h-5 text-green-dark" />;
    }
    if (status === 'active') {
      return <Loader2 className="w-5 h-5 text-ink animate-spin" />;
    }
    return <div className="w-5 h-5 rounded-full border-2 border-ink/20" />;
  }, []);

  return (
    <motion.div
      key="processing"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="flex flex-col items-center justify-center text-center min-h-[calc(100vh-200px)]"
    >
      {/* Pulsing logo */}
      <motion.div
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-8"
        style={{ filter: 'drop-shadow(0 0 40px rgba(168, 85, 247, 0.12))' }}
      >
        <SignalLogo size="xl" />
      </motion.div>

      <h2 className="text-2xl md:text-3xl font-heading font-bold mb-2">
        Analyzing your reel...
      </h2>
      <p className="text-ink-light mb-10">Usually takes 15-30 seconds</p>

      {/* Progress stepper */}
      <div className="w-full max-w-sm space-y-4 mb-10">
        {steps.map((step) => (
          <div key={step.label} className="flex items-center gap-3">
            {renderStepIcon(step.status)}
            <span
              className={
                step.status === 'complete'
                  ? 'text-ink font-medium'
                  : step.status === 'active'
                    ? 'text-ink font-medium'
                    : 'text-ink/40'
              }
            >
              {step.label}
            </span>
          </div>
        ))}
      </div>

      {/* Did you know? */}
      <div className="bg-card rounded-xl border border-ink/10 p-4 mt-6 text-sm text-ink-light max-w-md mx-auto mb-8">
        <span className="font-semibold text-ink">Did you know?</span>{' '}
        73% of viral reels share 3 specific patterns. We&apos;ll show you which ones.
      </div>

      {/* Rotating micro-copy */}
      <AnimatePresence mode="wait">
        <motion.p
          key={microCopyIndex}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="text-sm text-ink-light italic"
        >
          {MICRO_COPY[microCopyIndex]}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  );
}
