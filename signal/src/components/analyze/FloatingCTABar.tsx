import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { useUser } from '@/src/contexts/UserContext';

export function FloatingCTABar() {
  const [isDismissed, setIsDismissed] = useState(false);
  const { isPro } = useUser();
  const navigate = useNavigate();

  if (isDismissed) return null;

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-warm-bg/90 backdrop-blur-xl border-t border-ink/10 px-4 pt-3 pb-[env(safe-area-inset-bottom)]">
      <div className="relative flex items-center justify-center pb-3">
        <button
          onClick={() => setIsDismissed(true)}
          className="absolute top-0 right-0 p-1 text-ink-light hover:text-ink transition-colors"
          aria-label="Dismiss"
        >
          <X className="w-4 h-4" />
        </button>

        {isPro ? (
          <button
            onClick={() => navigate('/ideas')}
            className="w-full max-w-sm bg-ink text-warm-bg rounded-full py-3 font-semibold hover:bg-ink/90 transition-colors text-sm"
          >
            Create New Idea <ArrowRight className="w-4 h-4 inline ml-1" />
          </button>
        ) : (
          <button
            onClick={() => navigate('/ideas')}
            className="w-full max-w-sm bg-ink text-warm-bg rounded-full py-3 font-semibold hover:bg-ink/90 transition-colors text-sm"
          >
            Build My Next Reel <ArrowRight className="w-4 h-4 inline ml-1" />
          </button>
        )}
      </div>
    </div>
  );
}
