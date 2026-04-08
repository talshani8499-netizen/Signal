import { motion } from 'motion/react';
import { Radio, ArrowRight, Ruler, Anchor, Music, type LucideIcon } from 'lucide-react';
import { useUser } from '@/src/contexts/UserContext';
import { mockNicheInsights } from '@/src/data/mockDashboardData';

const nicheDisplayNames: Record<string, string> = {
  ecommerce: 'E-commerce',
  fitness: 'Fitness',
  beauty: 'Beauty',
  food: 'Food',
  'real-estate': 'Real Estate',
};

const insightIconMap: Record<string, LucideIcon> = {
  ruler: Ruler,
  anchor: Anchor,
  music: Music,
};

export function NichePulse() {
  const { user, isPro } = useUser();
  const niche = user?.niche ?? 'ecommerce';
  const nicheLabel = nicheDisplayNames[niche] ?? niche;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.3 }}
    >
      <h2 className="text-lg font-semibold text-ink mb-4">
        <Radio className="w-5 h-5 inline mr-1" /> What&apos;s working in {nicheLabel} this week
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {mockNicheInsights.map((insight, index) => {
          const isLocked = !isPro && index === 2;

          return (
            <div
              key={insight.id}
              className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5 flex flex-col relative overflow-hidden"
            >
              {isLocked && (
                <div className="absolute inset-0 bg-card/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center p-4 text-center">
                  <span className="text-sm font-medium text-ink mb-1">
                    Unlock all niche insights
                  </span>
                  <span className="text-xs text-lilac-dark font-medium">
                    with Pro <ArrowRight className="w-3 h-3 inline ml-0.5" />
                  </span>
                </div>
              )}
              <div className="flex items-center gap-2 mb-3">
                {(() => {
                  const IconComponent = insightIconMap[insight.icon];
                  return IconComponent ? <IconComponent className="w-5 h-5 text-ink-light" /> : null;
                })()}
                <span className="text-xs font-medium text-ink-light uppercase tracking-wider">
                  {insight.category}
                </span>
              </div>
              <h3 className="text-sm font-semibold text-ink mb-2">{insight.title}</h3>
              <p className="text-xs text-ink-light leading-relaxed">{insight.description}</p>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}
