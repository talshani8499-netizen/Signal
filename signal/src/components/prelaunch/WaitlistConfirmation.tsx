import { motion } from 'motion/react';

export function WaitlistConfirmation() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="text-center space-y-4 py-4"
    >
      <p className="text-2xl font-heading font-bold">You're on the list.</p>
      <p className="text-ink-light">
        We'll notify you the moment Signal goes live.
      </p>
      <a
        href="#"
        className="inline-flex items-center gap-2 bg-discord text-white px-6 py-3 rounded-full font-medium hover:bg-discord/85 transition-colors"
      >
        Join Signal Discord
      </a>
      <p className="text-sm text-ink-light">
        Position <span className="font-mono font-semibold text-ink">#847</span>{' '}
        on the waitlist
      </p>
    </motion.div>
  );
}
