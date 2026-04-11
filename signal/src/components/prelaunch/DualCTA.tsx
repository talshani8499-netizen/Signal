import { useState } from 'react';
import { Check } from 'lucide-react';
import { WaitlistForm } from '@/src/components/prelaunch/WaitlistForm';
import { FoundingMemberCard } from '@/src/components/prelaunch/FoundingMemberCard';
import { track } from '@/src/lib/analytics';

interface DualCTAProps {
  readonly variant?: 'hero' | 'inline';
}

const WAITLIST_PERKS = [
  'Early access',
  'Discord community',
  'Beta testing',
  'Launch notification',
] as const;

function WaitlistCard() {
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="bg-card rounded-2xl border border-ink/10 shadow-sm p-6 flex flex-col items-start gap-4">
      <div className="space-y-1">
        <h3 className="text-lg font-heading font-bold">
          Join the Waitlist &mdash; Free
        </h3>
        <p className="text-sm text-ink-light">
          Be first in line when Signal launches.
        </p>
      </div>

      <ul className="space-y-2 w-full">
        {WAITLIST_PERKS.map((perk) => (
          <li key={perk} className="flex items-start gap-2 text-sm">
            <Check className="w-4 h-4 text-green-dark mt-0.5 shrink-0" />
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      {!showForm ? (
        <button
          onClick={() => {
            setShowForm(true);
            track('waitlist_cta_clicked');
          }}
          className="w-full bg-ink text-warm-bg py-3 rounded-full font-medium hover:bg-ink/90 transition-colors"
        >
          Join Waitlist
        </button>
      ) : (
        <WaitlistForm />
      )}
    </div>
  );
}

function InlineDualCTA() {
  const [showWaitlist, setShowWaitlist] = useState(false);
  const [showFounder, setShowFounder] = useState(false);

  if (showWaitlist) {
    return (
      <div className="max-w-md mx-auto">
        <WaitlistForm />
      </div>
    );
  }

  if (showFounder) {
    return (
      <div className="max-w-md mx-auto">
        <FoundingMemberCard />
      </div>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
      <button
        onClick={() => {
          setShowWaitlist(true);
          track('waitlist_cta_clicked', { variant: 'inline' });
        }}
        className="bg-ink text-warm-bg px-8 py-3 rounded-full font-medium hover:bg-ink/90 transition-colors"
      >
        Join Waitlist &mdash; Free
      </button>
      <button
        onClick={() => {
          setShowFounder(true);
          track('founding_cta_clicked', { variant: 'inline' });
        }}
        className="bg-lilac-dark text-white px-8 py-3 rounded-full font-medium hover:bg-lilac-dark/90 transition-colors"
      >
        Become a Founder &mdash; $5
      </button>
    </div>
  );
}

export function DualCTA({ variant = 'hero' }: DualCTAProps) {
  if (variant === 'inline') {
    return <InlineDualCTA />;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-2xl mx-auto">
      <WaitlistCard />
      <FoundingMemberCard />
    </div>
  );
}
