import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { Radio, Video } from 'lucide-react';
import { useUser } from '@/src/contexts/UserContext';

const nicheDisplayNames: Record<string, string> = {
  ecommerce: 'E-commerce',
  fitness: 'Fitness',
  beauty: 'Beauty',
  food: 'Food',
  'real-estate': 'Real Estate',
};

const trendingReels = [
  { id: 'tr1', title: 'Split-screen comparisons surge', thumbnailUrl: '/reels/winning_twins_3.jpg', insight: '2.3x more saves this week' },
  { id: 'tr2', title: '"Stop scrolling" hooks win', thumbnailUrl: '/reels/what_winners_do_2.jpg', insight: 'Outperform by 40%' },
  { id: 'tr3', title: 'Lo-fi beats + voiceover', thumbnailUrl: '/reels/find_twins_3.jpg', insight: 'Top audio combo this week' },
  { id: 'tr4', title: 'Quick transitions dominate', thumbnailUrl: '/reels/winning_twins_5.jpg', insight: '3x higher completion rate' },
  { id: 'tr5', title: 'Text overlay trends up', thumbnailUrl: '/reels/what_winners_do_3.jpg', insight: 'Bold captions boost 28%' },
] as const;

export function NichePulse() {
  const { user } = useUser();
  const niche = user?.niche ?? 'ecommerce';
  const nicheLabel = nicheDisplayNames[niche] ?? niche;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-ink flex items-center gap-2">
          <Radio className="w-4 h-4" />
          What&apos;s working this week in {nicheLabel}
          <span className="w-2 h-2 rounded-full bg-red-dark animate-pulse" />
        </h2>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 items-start">
        {trendingReels.map((reel) => (
          <div
            key={reel.id}
            className="bg-card rounded-xl border border-ink/10 shadow-sm overflow-hidden flex flex-col group hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              <img
                src={reel.thumbnailUrl}
                alt={reel.title}
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-2.5">
              <h3 className="text-xs font-semibold text-ink line-clamp-1 mb-0.5">{reel.title}</h3>
              <p className="text-[11px] text-ink-light">{reel.insight}</p>
            </div>
          </div>
        ))}

        {/* Build a Video CTA */}
        <Link
          to="/ideas"
          className="col-span-2 sm:col-span-1 rounded-xl border-2 border-dashed border-amber-dark/30 flex flex-col items-center justify-center gap-2 group hover:border-amber-dark/60 hover:bg-amber/5 transition-all cursor-pointer aspect-[3/4]"
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform"
            style={{ background: 'linear-gradient(135deg, #F59E0B, #EA580C)' }}
          >
            <Video className="w-5 h-5" />
          </div>
          <span className="font-heading font-semibold text-sm text-amber-dark">Build a Video</span>
          <span className="text-xs text-ink-light">Get AI ideas</span>
        </Link>
      </div>
    </motion.div>
  );
}
