import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function DailyAction() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="bg-lilac/10 rounded-2xl border border-lilac/20 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
    >
      <div>
        <h3 className="text-base font-semibold text-ink mb-1">
          Ready to analyze your next reel?
        </h3>
        <p className="text-sm text-ink-light">
          Keep your streak alive and improve your Creator Score.
        </p>
      </div>
      <Link
        to="/analyze"
        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-ink text-warm-bg font-semibold rounded-full hover:bg-ink/90 transition-transform hover:scale-105 active:scale-95 shrink-0 text-sm"
      >
        Analyze Now
      </Link>
    </motion.div>
  );
}
