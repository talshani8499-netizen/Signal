import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'motion/react';
import { Link as LinkIcon, ArrowRight } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { useUser } from '@/src/contexts/UserContext';
import { track } from '@/src/lib/analytics';

interface UploadStateProps {
  readonly onAnalyze: (url: string) => void;
}

export function UploadState({ onAnalyze }: UploadStateProps) {
  const [searchParams] = useSearchParams();
  const [url, setUrl] = useState('');
  const [hasAutoSubmitted, setHasAutoSubmitted] = useState(false);
  const { freeAnalysesRemaining, isPro } = useUser();

  const handleSubmit = useCallback(() => {
    const trimmed = url.trim();
    if (!trimmed) return;
    track('analyze_submit', { url: trimmed });
    onAnalyze(trimmed);
  }, [url, onAnalyze]);

  // Auto-fill from URL params
  useEffect(() => {
    const paramUrl = searchParams.get('url');
    if (paramUrl && !hasAutoSubmitted) {
      setUrl(paramUrl);
      setHasAutoSubmitted(true);
      track('analyze_auto_submit', { url: paramUrl });
      onAnalyze(paramUrl);
    }
  }, [searchParams, hasAutoSubmitted, onAnalyze]);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter') {
        handleSubmit();
      }
    },
    [handleSubmit],
  );

  return (
    <motion.div
      key="upload"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="w-full max-w-2xl text-center relative"
    >
      {/* Free analyses badge */}
      {!isPro && (
        <div className="absolute -top-4 right-0 bg-lilac/20 text-lilac-dark text-xs font-semibold px-3 py-1 rounded-full">
          {freeAnalysesRemaining} free {freeAnalysesRemaining === 1 ? 'analysis' : 'analyses'} remaining
        </div>
      )}

      <h1 className="text-3xl md:text-4xl font-heading font-bold tracking-tight mb-4">
        Analyze your reel
      </h1>
      <p className="text-lg text-ink-light mb-10">
        Paste your link below to see how your content compares to top performers in your niche.
      </p>

      <div className="relative flex items-center shadow-xl shadow-ink/5 rounded-xl w-full">
        <LinkIcon className="absolute left-5 w-5 h-5 text-ink/40" />
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste your Instagram, TikTok, or YouTube link"
          aria-label="Paste your reel URL"
          className="w-full h-16 md:h-20 pl-14 pr-36 md:pr-40 rounded-xl border-2 border-ink/10 bg-card text-base md:text-lg focus:outline-none focus:border-ink/30 transition-colors"
        />
        <button
          onClick={handleSubmit}
          disabled={!url.trim()}
          className="absolute right-2 md:right-3 top-2 md:top-3 bottom-2 md:bottom-3 px-5 md:px-8 bg-ink text-warm-bg rounded-full font-semibold hover:bg-ink/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm md:text-base"
        >
          Analyze <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Platform recognition */}
      <div className="text-xs text-ink-light/60 flex items-center justify-center gap-3 mt-4">
        <span>Works with</span>
        <span className="px-2 py-0.5 rounded bg-ink/5">Instagram</span>
        <span className="px-2 py-0.5 rounded bg-ink/5">TikTok</span>
        <span className="px-2 py-0.5 rounded bg-ink/5">YouTube</span>
      </div>
    </motion.div>
  );
}
