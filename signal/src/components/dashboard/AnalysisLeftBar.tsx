import { Link } from 'react-router-dom';
import { useUser } from '@/src/contexts/UserContext';

export function AnalysisLeftBar() {
  const { isPro, freeAnalysesRemaining } = useUser();

  if (isPro) return null;

  return (
    <div className="flex justify-center">
      <div className="bg-card rounded-full border border-ink/10 shadow-sm px-5 py-2 flex items-center gap-3">
        <span className="text-sm font-medium text-ink">
          {freeAnalysesRemaining}/2 analyses left
        </span>
        <span className="inline-flex items-center w-20 h-2 rounded-full bg-ink/10 overflow-hidden">
          <span
            className="h-full rounded-full"
            style={{
              width: `${(freeAnalysesRemaining / 2) * 100}%`,
              background: 'linear-gradient(135deg, #A855F7, #6366F1)',
            }}
          />
        </span>
        <Link
          to="/#pricing"
          className="text-xs font-semibold text-lilac-dark hover:underline"
        >
          Go Pro
        </Link>
      </div>
    </div>
  );
}
