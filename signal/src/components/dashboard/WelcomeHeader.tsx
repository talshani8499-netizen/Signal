import { Link } from 'react-router-dom';
import { Zap, Clapperboard } from 'lucide-react';
import { useUser } from '@/src/contexts/UserContext';
import { NicheBadge } from '@/src/components/shared/NicheBadge';
import { mockCreatorScore } from '@/src/data/mockDashboardData';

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
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
      <div className="flex flex-col gap-1">
        <h1 className="text-xl sm:text-2xl font-heading font-bold tracking-tight">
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
              <Clapperboard className="w-3.5 h-3.5" />
              <span className="inline-flex items-center gap-2">
                {freeAnalysesRemaining}/2 free analyses
                <span className="inline-flex items-center w-24 h-2.5 rounded-full bg-ink/10 overflow-hidden">
                  <span
                    className="h-full rounded-full"
                    style={{
                      width: `${(freeAnalysesRemaining / 2) * 100}%`,
                      background: 'linear-gradient(135deg, #A855F7, #6366F1)',
                    }}
                  />
                </span>
              </span>
              <Link
                to="/#pricing"
                className="text-lilac-dark font-medium hover:underline ml-1"
              >
                Go Pro
              </Link>
            </span>
          )}
        </div>
        <p className="text-sm text-ink-light">
          You&apos;ve improved <span className="font-semibold text-green-dark">+{mockCreatorScore.monthlyChange} pts</span> this month across {mockCreatorScore.analysesDone} reels analyzed.
        </p>
      </div>
    </div>
  );
}
