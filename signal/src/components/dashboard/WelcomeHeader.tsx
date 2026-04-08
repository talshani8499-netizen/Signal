import { Link } from 'react-router-dom';
import { Zap, Clapperboard } from 'lucide-react';
import { useUser } from '@/src/contexts/UserContext';
import { NicheBadge } from '@/src/components/shared/NicheBadge';

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 18) return 'Good afternoon';
  return 'Good evening';
}

export function WelcomeHeader() {
  const { user, isPro, freeAnalysesRemaining } = useUser();

  if (!user) return null;

  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-2xl sm:text-3xl font-serif font-bold tracking-tight">
          {getGreeting()}, {user.displayName.split(' ')[0]}
        </h1>
        <div className="flex items-center gap-2 flex-wrap">
          <NicheBadge niche={user.niche} />
          {isPro ? (
            <span className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-medium bg-lilac text-lilac-dark">
              <Zap className="w-3.5 h-3.5" /> Pro Member
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-sm text-ink-light">
              <Clapperboard className="w-3.5 h-3.5" /> {freeAnalysesRemaining} free analyses remaining
              <Link
                to="/#pricing"
                className="text-lilac-dark font-medium hover:underline ml-1"
              >
                Go Pro
              </Link>
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
