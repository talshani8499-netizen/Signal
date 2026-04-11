import { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { PillSelector } from '@/src/components/shared/PillSelector';

const FORMAT_OPTIONS = [
  { value: 'reel', label: 'Reel' },
  { value: 'short', label: 'Short' },
  { value: 'tiktok', label: 'TikTok' },
  { value: 'any-format', label: 'Any' },
] as const;

const AUDIO_OPTIONS = [
  { value: 'trending', label: 'Trending Sound' },
  { value: 'voiceover', label: 'Voiceover' },
  { value: 'no-audio', label: 'No Audio' },
  { value: 'any-audio', label: 'Any' },
] as const;

const MOOD_OPTIONS = [
  { value: 'educational', label: 'Educational' },
  { value: 'entertaining', label: 'Entertaining' },
  { value: 'inspirational', label: 'Inspirational' },
  { value: 'controversial', label: 'Controversial' },
  { value: 'any-mood', label: 'Any' },
] as const;

interface WizardPreferencesProps {
  readonly onGenerate: (preferences: {
    readonly format: readonly string[];
    readonly audio: readonly string[];
    readonly mood: readonly string[];
  }) => void;
  readonly onBack: () => void;
}

export function WizardPreferences({
  onGenerate,
  onBack,
}: WizardPreferencesProps) {
  const [selectedFormat, setSelectedFormat] = useState<readonly string[]>([]);
  const [selectedAudio, setSelectedAudio] = useState<readonly string[]>([]);
  const [selectedMood, setSelectedMood] = useState<readonly string[]>([]);

  const handleFormatSelect = useCallback((value: string) => {
    setSelectedFormat((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  }, []);

  const handleAudioSelect = useCallback((value: string) => {
    setSelectedAudio((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  }, []);

  const handleMoodSelect = useCallback((value: string) => {
    setSelectedMood((prev) =>
      prev.includes(value)
        ? prev.filter((v) => v !== value)
        : [...prev, value]
    );
  }, []);

  const handleGenerate = () => {
    onGenerate({
      format: selectedFormat,
      audio: selectedAudio,
      mood: selectedMood,
    });
  };

  const handleSkip = () => {
    onGenerate({ format: [], audio: [], mood: [] });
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
        Set Your Preferences
      </h2>
      <p className="mb-8 text-sm text-ink-light">
        Help the AI tailor the idea to your style. Select one or more in each
        category.
      </p>

      <div className="space-y-6">
        <div>
          <label className="mb-2 block text-sm font-semibold text-ink">
            Format
          </label>
          <PillSelector
            options={[...FORMAT_OPTIONS]}
            selected={[...selectedFormat]}
            onSelect={handleFormatSelect}
            multiSelect
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-ink">
            Audio
          </label>
          <PillSelector
            options={[...AUDIO_OPTIONS]}
            selected={[...selectedAudio]}
            onSelect={handleAudioSelect}
            multiSelect
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-ink">
            Mood
          </label>
          <PillSelector
            options={[...MOOD_OPTIONS]}
            selected={[...selectedMood]}
            onSelect={handleMoodSelect}
            multiSelect
          />
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <button
          type="button"
          onClick={handleGenerate}
          className="w-full cursor-pointer rounded-xl bg-lilac-dark px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-lilac-dark/90"
        >
          Generate
        </button>
        <button
          type="button"
          onClick={handleSkip}
          className="cursor-pointer text-sm text-ink-light underline underline-offset-2 transition-colors hover:text-ink"
        >
          Skip (surprise me)
        </button>
      </div>
    </motion.div>
  );
}
