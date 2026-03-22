import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { WaitlistConfirmation } from '@/src/components/prelaunch/WaitlistConfirmation';
import { track } from '@/src/lib/analytics';

export function WaitlistForm() {
  const [email, setEmail] = useState('');
  const [handle, setHandle] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;

    // Placeholder: no backend yet
    console.log('[Waitlist]', { email, handle });
    track('waitlist_submitted', { email, handle });
    setSubmitted(true);
  }

  if (submitted) {
    return <WaitlistConfirmation />;
  }

  return (
    <motion.form
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: 'auto' }}
      transition={{ duration: 0.3 }}
      onSubmit={handleSubmit}
      className="space-y-3 pt-4"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-warm-bg text-ink placeholder:text-ink-light/60 focus:outline-none focus:ring-2 focus:ring-lilac-dark/30 transition-shadow"
      />
      <input
        type="text"
        value={handle}
        onChange={(e) => setHandle(e.target.value)}
        placeholder="@yourhandle (optional)"
        className="w-full px-4 py-3 rounded-xl border border-ink/10 bg-warm-bg text-ink placeholder:text-ink-light/60 focus:outline-none focus:ring-2 focus:ring-lilac-dark/30 transition-shadow"
      />
      <button
        type="submit"
        className="w-full bg-ink text-warm-bg py-3 rounded-full font-medium hover:bg-ink/90 transition-colors"
      >
        Join the Waitlist
      </button>
      <p className="text-xs text-ink-light text-center">
        No spam. Just a heads up when we launch.
      </p>
    </motion.form>
  );
}
