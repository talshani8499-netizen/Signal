import { motion } from 'motion/react';

export function FounderConfirmation() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4 }}
      className="text-center space-y-4 py-4"
    >
      <p className="text-2xl font-heading font-bold">
        You're a Founder. This means the world to us.
      </p>
      <p className="text-ink-light max-w-md mx-auto">
        You just bet on a tiny team building something we deeply believe in. We
        won't forget that. You're not a customer &mdash; you're part of this
        story.
      </p>
      <p className="text-sm font-mono text-lilac-dark font-semibold">
        Founding Member #123
      </p>
      <a
        href="#"
        className="inline-flex items-center gap-2 bg-discord text-white px-6 py-3 rounded-full font-medium hover:bg-discord/85 transition-colors"
      >
        Join the Founders on Discord
      </a>
    </motion.div>
  );
}
