import { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { PillSelector } from '@/src/components/shared/PillSelector';

const GOAL_OPTIONS = [
  { value: 'views', label: 'More Views' },
  { value: 'followers', label: 'More Followers' },
  { value: 'sales', label: 'More Sales' },
  { value: 'brand', label: 'Brand Awareness' },
] as const;

interface WizardConceptProps {
  readonly onGenerate: (data: {
    readonly concept: string;
    readonly goals: readonly string[];
  }) => void;
  readonly onBack: () => void;
}

export function WizardConcept({ onGenerate, onBack }: WizardConceptProps) {
  const [concept, setConcept] = useState('');
  const [selectedGoals, setSelectedGoals] = useState<readonly string[]>([]);

  const handleGoalSelect = useCallback((value: string) => {
    setSelectedGoals((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  }, []);

  const handleGenerate = () => {
    if (concept.trim()) {
      onGenerate({ concept: concept.trim(), goals: selectedGoals });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.25 }}
      className="mx-auto max-w-lg px-4 py-8"
    >
      <button
        type="button"
        onClick={onBack}
        className="mb-6 flex cursor-pointer items-center gap-2 text-sm font-medium text-ink-light transition-colors hover:text-ink"
      >
        <ArrowLeft className="h-4 w-4" />
        Back
      </button>

      <h2 className="mb-1 font-heading text-2xl font-bold text-ink">
        Describe Your Idea
      </h2>
      <p className="mb-8 text-sm text-ink-light">
        Tell us what you want to create content about and we will build the full
        blueprint.
      </p>

      <div className="space-y-6">
        <div>
          <label
            htmlFor="concept-input"
            className="mb-2 block text-sm font-semibold text-ink"
          >
            Your Concept
          </label>
          <textarea
            id="concept-input"
            value={concept}
            onChange={(e) => setConcept(e.target.value)}
            placeholder="What do you want to create content about?"
            rows={4}
            className="w-full resize-none rounded-xl border border-ink/15 bg-warm-bg px-4 py-3 text-sm text-ink placeholder:text-ink-light/60 focus:border-lilac-dark focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-ink">
            Goal
          </label>
          <PillSelector
            options={[...GOAL_OPTIONS]}
            selected={[...selectedGoals]}
            onSelect={handleGoalSelect}
            multiSelect
          />
        </div>
      </div>

      <div className="mt-8">
        <button
          type="button"
          onClick={handleGenerate}
          disabled={!concept.trim()}
          className="w-full cursor-pointer rounded-xl bg-lilac-dark px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-lilac-dark/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          Generate Idea
        </button>
      </div>
    </motion.div>
  );
}
