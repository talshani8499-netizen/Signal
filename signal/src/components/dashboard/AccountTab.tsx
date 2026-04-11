import { useCallback } from 'react';
import { motion } from 'motion/react';
import { Link, useNavigate } from 'react-router-dom';
import {
  CreditCard,
  Repeat,
  Bell,
  Gift,
  LogOut,
  ChevronRight,
  Clapperboard,
} from 'lucide-react';
import { useUser } from '@/src/contexts/UserContext';

interface ActionItem {
  readonly icon: typeof CreditCard;
  readonly label: string;
  readonly subtitle?: string;
  readonly comingSoon?: boolean;
}

const actions: readonly ActionItem[] = [
  { icon: CreditCard, label: 'Manage subscription' },
  { icon: Repeat, label: 'Change niche' },
  { icon: Bell, label: 'Notifications', comingSoon: true },
  { icon: Gift, label: 'Refer a friend', comingSoon: true },
  { icon: LogOut, label: 'Sign out' },
];

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function AccountTab() {
  const { user, isPro, freeAnalysesRemaining, setUser } = useUser();
  const navigate = useNavigate();

  const handleAction = useCallback(
    (label: string) => {
      switch (label) {
        case 'Manage subscription':
          navigate('/#pricing');
          break;
        case 'Change niche':
          alert('Coming soon');
          break;
        case 'Sign out':
          setUser(null);
          navigate('/');
          break;
        default:
          break;
      }
    },
    [navigate, setUser]
  );

  if (!user) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col gap-6"
    >
      <h1 className="text-2xl font-heading font-bold tracking-tight">Account</h1>

      {/* Upgrade card for free users */}
      {!isPro && (
        <div
          className="rounded-2xl p-[2px]"
          style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}
        >
          <div className="bg-card rounded-[14px] p-6 text-center">
            <h3 className="text-lg font-semibold text-ink mb-2">
              Unlock the full Signal experience
            </h3>
            <div className="flex items-center justify-center gap-2 mb-3">
              <Clapperboard className="w-4 h-4 text-ink-light" />
              <span className="text-sm text-ink-light">
                You've used {2 - (freeAnalysesRemaining ?? 0)} of 2 free analyses
              </span>
            </div>
            <div className="w-full max-w-xs mx-auto h-2 rounded-full bg-ink/10 overflow-hidden mb-4">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${((freeAnalysesRemaining ?? 0) / 2) * 100}%`,
                  background: 'linear-gradient(135deg, #A855F7, #6366F1)',
                }}
              />
            </div>
            <p className="text-sm text-ink-light mb-4 max-w-md mx-auto">
              Get unlimited analyses, full niche insights, Reel Blueprints, and more.
            </p>
            <Link
              to="/#pricing"
              className="inline-flex items-center gap-2 px-6 py-3 bg-ink text-warm-bg font-semibold rounded-full hover:bg-ink/90 transition-transform hover:scale-105 active:scale-95 text-sm"
            >
              Upgrade to Pro
            </Link>
          </div>
        </div>
      )}

      {/* Profile card */}
      <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-lilac flex items-center justify-center text-lilac-dark font-bold text-lg shrink-0">
            {getInitials(user.displayName)}
          </div>
          <div className="min-w-0">
            <p className="font-semibold text-ink truncate">{user.displayName}</p>
            <p className="text-sm text-ink-light truncate">{user.email}</p>
            <span className="inline-flex items-center gap-1 mt-1 text-xs font-medium bg-lilac/40 text-lilac-dark px-2 py-0.5 rounded-full capitalize">
              {user.plan} plan
            </span>
          </div>
        </div>
      </div>

      {/* Actions list */}
      <div className="bg-card rounded-2xl border border-ink/10 shadow-sm divide-y divide-ink/10 overflow-hidden">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.label}
              type="button"
              disabled={action.comingSoon}
              onClick={() => handleAction(action.label)}
              className="flex items-center gap-3 w-full px-5 py-4 text-left hover:bg-ink/[0.03] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Icon className="w-5 h-5 text-ink-light shrink-0" />
              <span className="text-sm font-medium text-ink flex-1">{action.label}</span>
              {action.comingSoon ? (
                <span className="text-[10px] font-medium text-ink-light bg-ink/10 px-2 py-0.5 rounded-full">
                  Coming soon
                </span>
              ) : (
                <ChevronRight className="w-4 h-4 text-ink-light" />
              )}
            </button>
          );
        })}
      </div>
    </motion.div>
  );
}
