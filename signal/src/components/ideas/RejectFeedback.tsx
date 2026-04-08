import { useState } from 'react';
import { motion } from 'motion/react';
import { X } from 'lucide-react';

const REJECTION_REASONS = [
  'Not relevant to my niche',
  'Too similar to existing content',
  'Not enough data backing',
  "Doesn't match my style",
  'Other',
] as const;

interface RejectFeedbackProps {
  readonly onSubmit: (reason: string) => void;
  readonly onCancel: () => void;
}

export function RejectFeedback({ onSubmit, onCancel }: RejectFeedbackProps) {
  const [selectedReason, setSelectedReason] = useState<string>('');
  const [otherText, setOtherText] = useState('');

  const handleSubmit = () => {
    const reason =
      selectedReason === 'Other'
        ? `Other: ${otherText}`
        : selectedReason;
    if (reason) {
      onSubmit(reason);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-label="Reject idea feedback"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/40 p-4"
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.95, opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="w-full max-w-md rounded-2xl bg-card p-6 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-ink">
            Why are you rejecting this idea?
          </h3>
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-full p-1 text-ink-light transition-colors hover:bg-ink/5 hover:text-ink"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-2">
          {REJECTION_REASONS.map((reason) => (
            <label
              key={reason}
              className="flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors hover:bg-warm-bg"
            >
              <input
                type="radio"
                name="rejection-reason"
                value={reason}
                checked={selectedReason === reason}
                onChange={() => setSelectedReason(reason)}
                className="h-4 w-4 accent-lilac-dark"
              />
              <span className="text-sm text-ink">{reason}</span>
            </label>
          ))}
        </div>

        {selectedReason === 'Other' && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="mt-3 overflow-hidden"
          >
            <textarea
              value={otherText}
              onChange={(e) => setOtherText(e.target.value)}
              placeholder="Tell us more..."
              aria-label="Other rejection reason"
              rows={3}
              className="w-full resize-none rounded-xl border border-ink/15 bg-warm-bg px-4 py-3 text-sm text-ink placeholder:text-ink-light/60 focus:border-lilac-dark focus:outline-none"
            />
          </motion.div>
        )}

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 cursor-pointer rounded-xl border border-ink/15 px-4 py-2.5 text-sm font-medium text-ink-light transition-colors hover:border-ink/30 hover:text-ink"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={
              !selectedReason ||
              (selectedReason === 'Other' && !otherText.trim())
            }
            className="flex-1 cursor-pointer rounded-xl bg-red px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-red-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            Reject Idea
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
