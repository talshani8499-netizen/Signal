import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Zap, Crown, MessageCircle, Copy, Check, Link2 } from 'lucide-react';
import { SignalLogo } from '@/src/components/shared/SignalLogo';

interface ReferralModalProps {
  readonly open: boolean;
  readonly onClose: () => void;
}

export function ReferralModal({ open, onClose }: ReferralModalProps) {
  const [copied, setCopied] = useState(false);
  const referralLink = 'https://signal.so/ref/DEMO123';

  const handleCopy = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-w-md bg-card rounded-2xl shadow-xl border border-ink/10 overflow-hidden">

              {/* Hero banner */}
              <div className="relative px-6 pt-6 pb-5 overflow-hidden" style={{ background: 'linear-gradient(135deg, #FAF5FF 0%, #FDF2F8 50%, #FFF7ED 100%)' }}>
                <button
                  type="button"
                  onClick={onClose}
                  className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-ink/5 transition-colors cursor-pointer text-ink-light"
                  aria-label="Close"
                >
                  <X className="w-5 h-5" />
                </button>

                {/* Badge */}
                <div className="inline-flex items-center bg-card/80 backdrop-blur-sm rounded-full px-3 py-1 text-xs font-semibold text-ink mb-3 shadow-sm border border-ink/5">
                  Earn 50+ credits
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <h2 className="font-heading font-bold text-2xl sm:text-3xl text-ink leading-tight">
                      Spread the love
                    </h2>
                    <p className="text-sm text-ink-light mt-0.5">and earn free credits</p>
                  </div>

                  {/* Signal logo with gradient blob */}
                  <div className="relative w-24 h-24 shrink-0 -mr-2 -mb-2">
                    <div
                      className="absolute inset-0 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] blur-[3px] opacity-60"
                      style={{ background: 'linear-gradient(135deg, #C084FC 0%, #F472B6 40%, #FB923C 70%, #FBBF24 100%)' }}
                    />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <SignalLogo size="xl" className="drop-shadow-md" />
                    </div>
                  </div>
                </div>
              </div>

              {/* How it works */}
              <div className="px-6 py-5">
                <p className="text-sm font-semibold text-ink mb-4">How it works:</p>

                <div className="flex flex-col gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-lilac/15 flex items-center justify-center shrink-0">
                      <Zap className="w-4 h-4 text-lilac-dark" />
                    </div>
                    <p className="text-sm text-ink pt-1">Share your invite link</p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-lilac/15 flex items-center justify-center shrink-0">
                      <Crown className="w-4 h-4 text-lilac-dark" />
                    </div>
                    <p className="text-sm text-ink pt-1">
                      They sign up and get <span className="font-bold">1 extra free analysis</span>
                    </p>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-lilac/15 flex items-center justify-center shrink-0">
                      <MessageCircle className="w-4 h-4 text-lilac-dark" />
                    </div>
                    <p className="text-sm text-ink pt-1">
                      You get <span className="font-bold">50 credits</span> once they subscribe to Pro
                    </p>
                  </div>
                </div>

                {/* Stats */}
                <div className="mt-5">
                  <p className="text-sm text-ink-light">
                    <span className="font-bold text-ink">0</span> signed up, <span className="font-bold text-ink">0</span> converted
                  </p>
                </div>

                {/* Copy link */}
                <div className="mt-4 flex items-center gap-2 bg-warm-bg rounded-xl border border-ink/10 p-1.5 pl-4">
                  <Link2 className="w-4 h-4 text-ink-light shrink-0" />
                  <span className="text-sm text-ink-light truncate flex-1">{referralLink}</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="shrink-0 flex items-center gap-1.5 bg-ink text-warm-bg text-sm font-semibold px-4 py-2 rounded-lg hover:bg-ink/90 transition-colors cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy link
                      </>
                    )}
                  </button>
                </div>

                {/* Terms */}
                <div className="mt-4 text-center">
                  <button
                    type="button"
                    className="text-xs font-medium text-ink-light hover:text-ink transition-colors cursor-pointer underline-offset-2 hover:underline"
                  >
                    View Terms and Conditions
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
