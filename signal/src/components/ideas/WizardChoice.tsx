import { motion } from 'motion/react';
import { Sparkles, Lightbulb } from 'lucide-react';

type WizardPath = 'generate' | 'manual';

interface WizardChoiceProps {
  readonly onSelect: (path: WizardPath) => void;
}

export function WizardChoice({ onSelect }: WizardChoiceProps) {
  return (
    <div className="mx-auto max-w-lg px-4 py-8">
      <h2 className="mb-2 text-center font-heading text-2xl font-bold text-ink">
        Create a New Idea
      </h2>
      <p className="mb-8 text-center text-sm text-ink-light">
        How would you like to start?
      </p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <motion.button
          type="button"
          onClick={() => onSelect('generate')}
          whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(168,85,247,0.15)' }}
          transition={{ duration: 0.2 }}
          className="relative flex cursor-pointer flex-col items-center gap-4 rounded-2xl border-2 bg-card p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all"
          style={{ borderImage: 'linear-gradient(135deg, #A855F7, #6366F1) 1' }}
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full" style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}>
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-ink">
              Generate for Me
            </h3>
            <p className="mt-1 text-xs text-ink-light">
              AI creates an idea based on your preferences
            </p>
          </div>
          <span className="absolute -top-2.5 right-4 rounded-full px-2.5 py-0.5 text-[10px] font-bold text-white" style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}>
            Recommended
          </span>
        </motion.button>

        <motion.button
          type="button"
          onClick={() => onSelect('manual')}
          whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(251,191,36,0.15)' }}
          transition={{ duration: 0.2 }}
          className="flex cursor-pointer flex-col items-center gap-4 rounded-2xl border border-amber/30 bg-card p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all hover:border-amber-dark/40"
        >
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber/20">
            <Lightbulb className="h-7 w-7 text-amber-dark" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-ink">
              I Have an Idea
            </h3>
            <p className="mt-1 text-xs text-ink-light">
              Input your concept and we will build the blueprint
            </p>
          </div>
        </motion.button>
      </div>
    </div>
  );
}
