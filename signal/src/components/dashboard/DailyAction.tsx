import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export function DailyAction() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.4 }}
      className="bg-lilac/10 rounded-2xl border border-lilac/20 p-5 flex flex-col justify-between gap-3 h-full"
    >
      <div>
        <h3 className="text-sm font-semibold text-ink mb-1">
          Ready to analyze?
        </h3>
        <p className="text-xs text-ink-light">
          Keep your streak alive and improve your Creator Score.
        </p>
      </div>
      <Link
        to="/analyze"
        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-ink text-warm-bg font-semibold rounded-full hover:bg-ink/90 transition-transform hover:scale-105 active:scale-95 text-sm w-full"
      >
        Analyze Now
      </Link>
    </motion.div>
  );
}
