import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';
import { FounderConfirmation } from '@/src/components/prelaunch/FounderConfirmation';
import { track } from '@/src/lib/analytics';

const PERKS = [
  'Lifetime access to Signal Pro',
  'Skip the waitlist entirely',
  'Early access to new features',
  'Founding Member badge',
  'Direct line to the team',
  'Price locked forever',
] as const;

export function FoundingMemberCard() {
  const [expanded, setExpanded] = useState(false);
  const [email, setEmail] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  function handlePay(e: FormEvent) {
    e.preventDefault();
    if (!email) return;

    // Placeholder: no Stripe yet
    console.log('[FoundingMember]', { email });
    track('founding_member_paid', { email });
    setConfirmed(true);
  }

  if (confirmed) {
    return <FounderConfirmation />;
  }

  return (
    <div className="bg-card rounded-2xl border-2 border-lilac-dark/40 shadow-md p-6 flex flex-col items-start gap-4 relative overflow-hidden">
      {/* Highlight ribbon */}
      <div className="absolute top-0 right-0 bg-lilac-dark text-white text-xs font-semibold px-3 py-1 rounded-bl-xl">
        FOUNDING
      </div>

      <div className="space-y-1">
        <h3 className="text-lg font-heading font-bold flex items-center gap-2">
          Founding Member &mdash; $5
        </h3>
        <p className="text-sm text-ink-light">
          Lock in lifetime access. Support the mission.
        </p>
      </div>

      <ul className="space-y-2 w-full">
        {PERKS.map((perk) => (
          <li key={perk} className="flex items-start gap-2 text-sm">
            <Check className="w-4 h-4 text-green-dark mt-0.5 shrink-0" />
            <span>{perk}</span>
          </li>
        ))}
      </ul>

      {!expanded ? (
        <button
          onClick={() => {
            setExpanded(true);
            track('founding_member_expanded');
          }}
          className="w-full bg-lilac-dark text-white py-3 rounded-full font-medium hover:bg-lilac-dark/90 transition-colors"
        >
          Become a Founder
        </button>
      ) : (
        <motion.form
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          transition={{ duration: 0.3 }}
          onSubmit={handlePay}
          className="w-full space-y-3"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            aria-label="Email address"
            className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-warm-bg text-ink placeholder:text-ink-light/60 focus:outline-none transition-shadow"
          />
          <button
            type="submit"
            className="w-full bg-lilac-dark text-white py-3 rounded-full font-medium hover:bg-lilac-dark/90 transition-colors"
          >
            Pay $5 &mdash; Become a Founder
          </button>
          <p className="text-xs text-ink-light text-center">
            Powered by Stripe &middot; Only{' '}
            <span className="font-semibold">347</span> founding spots remaining
          </p>
        </motion.form>
      )}
    </div>
  );
}
