import { useState, useCallback } from 'react';
import { AnimatePresence } from 'motion/react';
import type { VideoIdea } from '@/src/types/VideoIdea';
import { mockGeneratedIdea } from '@/src/data/mockIdeasData';
import { WizardChoice } from './WizardChoice';
import { WizardPreferences } from './WizardPreferences';
import { WizardConcept } from './WizardConcept';
import { WizardLoading } from './WizardLoading';
import { IdeaDetail } from './IdeaDetail';

type WizardStep = 'choice' | 'preferences' | 'concept' | 'loading' | 'result';

interface IdeaWizardProps {
  readonly onClose: () => void;
  readonly onIdeaCreated: (idea: VideoIdea) => void;
}

export function IdeaWizard({ onClose, onIdeaCreated }: IdeaWizardProps) {
  const [step, setStep] = useState<WizardStep>('choice');
  const [generatedIdea, setGeneratedIdea] = useState<VideoIdea | null>(null);

  const handleChoiceSelect = (path: 'generate' | 'manual') => {
    if (path === 'generate') {
      setStep('preferences');
    } else {
      setStep('concept');
    }
  };

  const handlePreferencesGenerate = () => {
    setStep('loading');
  };

  const handleConceptGenerate = () => {
    setStep('loading');
  };

  const handleLoadingComplete = useCallback(() => {
    const idea: VideoIdea = {
      ...mockGeneratedIdea,
      id: `idea-gen-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setGeneratedIdea(idea);
    setStep('result');
  }, []);

  const handleStatusChange = (ideaId: string, status: VideoIdea['status']) => {
    if (generatedIdea && generatedIdea.id === ideaId) {
      const updatedIdea: VideoIdea = { ...generatedIdea, status };
      setGeneratedIdea(updatedIdea);
      onIdeaCreated(updatedIdea);
    }
  };

  const handleResultBack = () => {
    if (generatedIdea) {
      onIdeaCreated(generatedIdea);
    }
    onClose();
  };

  return (
    <AnimatePresence mode="wait">
      {step === 'choice' && (
        <WizardChoice key="choice" onSelect={handleChoiceSelect} />
      )}

      {step === 'preferences' && (
        <WizardPreferences
          key="preferences"
          onGenerate={handlePreferencesGenerate}
          onBack={() => setStep('choice')}
        />
      )}

      {step === 'concept' && (
        <WizardConcept
          key="concept"
          onGenerate={handleConceptGenerate}
          onBack={() => setStep('choice')}
        />
      )}

      {step === 'loading' && (
        <WizardLoading key="loading" onComplete={handleLoadingComplete} />
      )}

      {step === 'result' && generatedIdea && (
        <IdeaDetail
          key="result"
          idea={generatedIdea}
          onBack={handleResultBack}
          onStatusChange={handleStatusChange}
        />
      )}
    </AnimatePresence>
  );
}
