import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, Check, X, Pencil, TrendingUp, Lightbulb, FileText, Music, Layout, Target } from 'lucide-react';
import type { VideoIdea, IdeaStatus } from '@/src/types/VideoIdea';
import { IdeaDetailSection } from './IdeaDetailSection';
import { StatusDropdown } from './StatusDropdown';
import { RejectFeedback } from './RejectFeedback';

interface IdeaDetailProps {
  readonly idea: VideoIdea;
  readonly onBack: () => void;
  readonly onStatusChange: (ideaId: string, status: IdeaStatus) => void;
}

export function IdeaDetail({ idea, onBack, onStatusChange }: IdeaDetailProps) {
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [currentStatus, setCurrentStatus] = useState<IdeaStatus>(idea.status);

  const handleStatusChange = (status: IdeaStatus) => {
    setCurrentStatus(status);
    onStatusChange(idea.id, status);
  };

  const handleReject = (_reason: string) => {
    handleStatusChange('rejected');
    setShowRejectModal(false);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 40 }}
        transition={{ duration: 0.25 }}
        className="mx-auto max-w-2xl px-4 py-6"
      >
        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex cursor-pointer items-center gap-2 text-sm font-medium text-ink-light transition-colors hover:text-ink"
            aria-label="Go back"
          >
            <ArrowLeft className="h-4 w-4" />
            Back
          </button>
          <StatusDropdown
            currentStatus={currentStatus}
            onStatusChange={handleStatusChange}
          />
        </div>

        {/* Title & Meta */}
        <h2 className="mb-2 font-heading text-2xl font-bold text-ink">
          {idea.title}
        </h2>
        <div className="mb-6 flex flex-wrap gap-2">
          {idea.nicheTags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-lilac/40 px-3 py-1 text-xs font-medium text-lilac-dark"
            >
              {tag}
            </span>
          ))}
          <span className="rounded-full border border-ink/15 px-3 py-1 text-xs text-ink-light">
            {idea.targetLength}
          </span>
        </div>

        {/* Sections */}
        <div className="rounded-2xl border border-ink/10 bg-card px-5">
          <IdeaDetailSection
            title="Concept & Hook"
            defaultOpen
          >
            <div className="space-y-3">
              <div>
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink">
                  <Lightbulb className="h-3.5 w-3.5" />
                  Concept
                </div>
                <p>{idea.concept}</p>
              </div>
              <div>
                <div className="mb-1 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink">
                  <Target className="h-3.5 w-3.5" />
                  Hook
                </div>
                <p className="italic">&ldquo;{idea.hook}&rdquo;</p>
              </div>
            </div>
          </IdeaDetailSection>

          <IdeaDetailSection title="Script Outline">
            <div className="flex items-start gap-1.5">
              <FileText className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" />
              <p>{idea.script}</p>
            </div>
          </IdeaDetailSection>

          <IdeaDetailSection title="Audio Suggestion">
            <div className="flex items-start gap-1.5">
              <Music className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" />
              <p>{idea.suggestedAudio}</p>
            </div>
          </IdeaDetailSection>

          <IdeaDetailSection title="Visual Layout Tips">
            <div className="flex items-start gap-1.5">
              <Layout className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" />
              <p>{idea.visualLayout}</p>
            </div>
          </IdeaDetailSection>

          <IdeaDetailSection title="Data Backing">
            <div className="flex items-start gap-1.5">
              <TrendingUp className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ink" />
              <div>
                {idea.sourceTrend && (
                  <p className="mb-2 rounded-lg bg-green/10 px-3 py-2 text-sm text-green-dark">
                    {idea.sourceTrend}
                  </p>
                )}
                <p>
                  This idea is designed to leverage current trends in your niche
                  and has been optimized for maximum engagement based on
                  performance data from similar content.
                </p>
              </div>
            </div>
          </IdeaDetailSection>

          <IdeaDetailSection title="Positioning vs. Competitors">
            <p>{idea.positioning}</p>
          </IdeaDetailSection>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => handleStatusChange('approved')}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-green px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-green-dark"
          >
            <Check className="h-4 w-4" />
            Approve
          </button>
          <button
            type="button"
            onClick={() => setShowRejectModal(true)}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-red px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-dark"
          >
            <X className="h-4 w-4" />
            Reject
          </button>
          <button
            type="button"
            onClick={() => handleStatusChange('draft')}
            className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-amber px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-dark"
          >
            <Pencil className="h-4 w-4" />
            Edit
          </button>
        </div>
      </motion.div>

      {/* Reject Modal */}
      <AnimatePresence>
        {showRejectModal && (
          <RejectFeedback
            onSubmit={handleReject}
            onCancel={() => setShowRejectModal(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
