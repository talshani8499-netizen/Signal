import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TrendingUp, ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { AnimatedCounter } from '@/src/components/shared/AnimatedCounter';
import { mockCreatorScore } from '@/src/data/mockDashboardData';

interface Level {
  readonly min: number;
  readonly label: string;
  readonly color: string;
  readonly bg: string;
  readonly description: string;
}

const levels: readonly Level[] = [
  { min: 0,  label: 'Baby Penguin',     color: '#94A3B8', bg: '#F1F5F9', description: 'Every creator starts here. You\'re waddling toward greatness!' },
  { min: 20, label: 'Curious Fox',      color: '#F59E0B', bg: '#FFFBEB', description: 'You\'re sniffing out what works. Your instincts are sharpening!' },
  { min: 40, label: 'Rising Dolphin',   color: '#0EA5E9', bg: '#F0F9FF', description: 'Making waves! You\'re learning the rhythm of your niche.' },
  { min: 60, label: 'Bold Chameleon',   color: '#8B5CF6', bg: '#F5F3FF', description: 'You adapt, you evolve, you stand out. The algorithm notices.' },
  { min: 80, label: 'Thunder Eagle',    color: '#6366F1', bg: '#EEF2FF', description: 'Soaring above the noise. Your content commands attention.' },
  { min: 95, label: 'Golden Lion',      color: '#D97706', bg: '#FFFBEB', description: 'You rule your niche. Creators look up to you. Absolute legend.' },
];

function getCurrentLevel(score: number) {
  for (let i = levels.length - 1; i >= 0; i--) {
    if (score >= levels[i].min) return { level: levels[i], index: i };
  }
  return { level: levels[0], index: 0 };
}

function getNextLevel(score: number) {
  for (const level of levels) {
    if (score < level.min) return level;
  }
  return null;
}

/* ── Cute SVG Mascots ── */

function BabyPenguin({ size }: { readonly size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <ellipse cx="50" cy="58" rx="28" ry="32" fill="#334155" />
      <ellipse cx="50" cy="60" rx="20" ry="24" fill="#F8FAFC" />
      <circle cx="50" cy="38" r="22" fill="#334155" />
      <circle cx="42" cy="34" r="4.5" fill="white" />
      <circle cx="58" cy="34" r="4.5" fill="white" />
      <circle cx="43" cy="33.5" r="2.5" fill="#1E293B" />
      <circle cx="59" cy="33.5" r="2.5" fill="#1E293B" />
      <circle cx="44" cy="32.5" r="1" fill="white" />
      <circle cx="60" cy="32.5" r="1" fill="white" />
      <ellipse cx="50" cy="40" rx="3.5" ry="2" fill="#F59E0B" />
      <ellipse cx="32" cy="62" rx="8" ry="4" fill="#334155" transform="rotate(-20 32 62)" />
      <ellipse cx="68" cy="62" rx="8" ry="4" fill="#334155" transform="rotate(20 68 62)" />
      <ellipse cx="42" cy="88" rx="7" ry="4" fill="#F59E0B" />
      <ellipse cx="58" cy="88" rx="7" ry="4" fill="#F59E0B" />
      <circle cx="38" cy="44" r="5" fill="#FCA5A5" opacity="0.5" />
      <circle cx="62" cy="44" r="5" fill="#FCA5A5" opacity="0.5" />
    </svg>
  );
}

function CuriousFox({ size }: { readonly size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <polygon points="28,25 38,5 48,30" fill="#EA580C" />
      <polygon points="72,25 62,5 52,30" fill="#EA580C" />
      <polygon points="33,22 38,10 43,27" fill="#FED7AA" />
      <polygon points="67,22 62,10 57,27" fill="#FED7AA" />
      <ellipse cx="50" cy="55" rx="26" ry="30" fill="#EA580C" />
      <ellipse cx="50" cy="62" rx="16" ry="18" fill="#FFF7ED" />
      <circle cx="50" cy="40" r="22" fill="#EA580C" />
      <ellipse cx="50" cy="44" rx="14" ry="10" fill="#FFF7ED" />
      <circle cx="42" cy="36" r="4" fill="white" />
      <circle cx="58" cy="36" r="4" fill="white" />
      <circle cx="43" cy="35.5" r="2.5" fill="#431407" />
      <circle cx="59" cy="35.5" r="2.5" fill="#431407" />
      <circle cx="44" cy="34.5" r="1" fill="white" />
      <circle cx="60" cy="34.5" r="1" fill="white" />
      <ellipse cx="50" cy="43" rx="3" ry="2" fill="#1E293B" />
      <path d="M47 47 Q50 50 53 47" stroke="#431407" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <ellipse cx="80" cy="60" rx="3" ry="10" fill="#FFF7ED" transform="rotate(15 80 60)" />
    </svg>
  );
}

function RisingDolphin({ size }: { readonly size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <ellipse cx="50" cy="52" rx="22" ry="30" fill="#0284C7" />
      <ellipse cx="50" cy="56" rx="16" ry="22" fill="#BAE6FD" />
      <circle cx="50" cy="34" r="18" fill="#0284C7" />
      <ellipse cx="50" cy="30" rx="16" ry="10" fill="#0369A1" />
      <circle cx="42" cy="32" r="3.5" fill="white" />
      <circle cx="58" cy="32" r="3.5" fill="white" />
      <circle cx="43" cy="31.5" r="2" fill="#0C4A6E" />
      <circle cx="59" cy="31.5" r="2" fill="#0C4A6E" />
      <circle cx="44" cy="30.5" r="0.8" fill="white" />
      <circle cx="60" cy="30.5" r="0.8" fill="white" />
      <path d="M45 40 Q50 43 55 40" stroke="#0C4A6E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M50 22 Q55 10 60 18" fill="#0284C7" />
      <ellipse cx="30" cy="55" rx="10" ry="4" fill="#0284C7" transform="rotate(-30 30 55)" />
      <ellipse cx="70" cy="55" rx="10" ry="4" fill="#0284C7" transform="rotate(30 70 55)" />
      <ellipse cx="50" cy="82" rx="12" ry="6" fill="#0284C7" />
    </svg>
  );
}

function BoldChameleon({ size }: { readonly size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <ellipse cx="52" cy="55" rx="24" ry="22" fill="#7C3AED" />
      <circle cx="48" cy="38" r="20" fill="#8B5CF6" />
      <circle cx="48" cy="36" r="13" fill="#A78BFA" />
      <circle cx="48" cy="34" r="8" fill="white" />
      <circle cx="49" cy="33" r="5" fill="#4C1D95" />
      <circle cx="50.5" cy="32" r="2" fill="white" />
      <path d="M60 42 Q72 40 68 48" fill="#8B5CF6" stroke="#7C3AED" strokeWidth="1" />
      <path d="M30 55 Q18 52 22 60" fill="#7C3AED" />
      <path d="M70 55 Q82 52 78 60" fill="#7C3AED" />
      <path d="M75 70 C78 70, 82 66, 80 62 C78 58, 84 54, 88 56" stroke="#7C3AED" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="40" cy="76" rx="6" ry="4" fill="#6D28D9" />
      <ellipse cx="58" cy="76" rx="6" ry="4" fill="#6D28D9" />
      <circle cx="38" cy="55" r="4" fill="#C4B5FD" opacity="0.6" />
      <circle cx="58" cy="50" r="3" fill="#C4B5FD" opacity="0.6" />
      <circle cx="44" cy="62" r="2.5" fill="#C4B5FD" opacity="0.4" />
    </svg>
  );
}

function ThunderEagle({ size }: { readonly size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <ellipse cx="50" cy="58" rx="20" ry="24" fill="#4338CA" />
      <ellipse cx="50" cy="62" rx="14" ry="16" fill="#E0E7FF" />
      <circle cx="50" cy="36" r="18" fill="#4338CA" />
      <path d="M50 18 L46 28 L54 28 Z" fill="#F59E0B" />
      <circle cx="42" cy="34" r="4" fill="white" />
      <circle cx="58" cy="34" r="4" fill="white" />
      <circle cx="43" cy="33.5" r="2.5" fill="#1E1B4B" />
      <circle cx="59" cy="33.5" r="2.5" fill="#1E1B4B" />
      <circle cx="44" cy="32.5" r="1" fill="#A5B4FC" />
      <circle cx="60" cy="32.5" r="1" fill="#A5B4FC" />
      <path d="M46 42 L50 46 L54 42" stroke="#1E1B4B" strokeWidth="2" fill="#F59E0B" strokeLinejoin="round" />
      <path d="M20 45 Q10 30 30 50" fill="#4338CA" />
      <path d="M80 45 Q90 30 70 50" fill="#4338CA" />
      <path d="M22 44 Q14 32 28 48" fill="#312E81" />
      <path d="M78 44 Q86 32 72 48" fill="#312E81" />
      <path d="M48 25 L45 18 M52 25 L55 18" stroke="#F59E0B" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function GoldenLion({ size }: { readonly size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <circle cx="50" cy="42" r="30" fill="#D97706" />
      <circle cx="50" cy="42" r="28" fill="#FBBF24" opacity="0.5" />
      <circle cx="50" cy="44" r="20" fill="#F59E0B" />
      <ellipse cx="50" cy="58" rx="18" ry="22" fill="#F59E0B" />
      <ellipse cx="50" cy="62" rx="12" ry="14" fill="#FEF3C7" />
      <circle cx="43" cy="40" r="3.5" fill="white" />
      <circle cx="57" cy="40" r="3.5" fill="white" />
      <circle cx="44" cy="39.5" r="2" fill="#451A03" />
      <circle cx="58" cy="39.5" r="2" fill="#451A03" />
      <circle cx="45" cy="38.5" r="0.8" fill="white" />
      <circle cx="59" cy="38.5" r="0.8" fill="white" />
      <ellipse cx="50" cy="47" rx="3.5" ry="2.5" fill="#92400E" />
      <path d="M46 51 Q50 54 54 51" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <line x1="42" y1="48" x2="32" y2="46" stroke="#92400E" strokeWidth="1" strokeLinecap="round" />
      <line x1="42" y1="50" x2="33" y2="50" stroke="#92400E" strokeWidth="1" strokeLinecap="round" />
      <line x1="58" y1="48" x2="68" y2="46" stroke="#92400E" strokeWidth="1" strokeLinecap="round" />
      <line x1="58" y1="50" x2="67" y2="50" stroke="#92400E" strokeWidth="1" strokeLinecap="round" />
      <ellipse cx="50" cy="86" rx="6" ry="3" fill="#D97706" />
    </svg>
  );
}

const mascotComponents = [BabyPenguin, CuriousFox, RisingDolphin, BoldChameleon, ThunderEagle, GoldenLion];

const stats = [
  { label: 'Analyses done', value: String(mockCreatorScore.analysesDone) },
  { label: 'Avg percentile', value: `Top ${100 - mockCreatorScore.avgPercentile}%` },
  { label: 'Best reel', value: `Top ${100 - mockCreatorScore.bestPercentile}%` },
  { label: 'Trend', value: 'Improving', showTrendIcon: true },
];

export function CreatorScore() {
  const { score, maxScore, monthlyChange } = mockCreatorScore;
  const fillPercent = (score / maxScore) * 100;
  const { level: current, index: currentIdx } = getCurrentLevel(score);
  const next = getNextLevel(score);
  const [viewIndex, setViewIndex] = useState(currentIdx);
  const viewLevel = levels[viewIndex];
  const ViewMascot = mascotComponents[viewIndex];
  const isViewUnlocked = score >= viewLevel.min;
  const isViewCurrent = viewIndex === currentIdx;

  // Progress within current level toward next
  const nextMin = next?.min ?? maxScore;
  const levelProgress = ((score - current.min) / (nextMin - current.min)) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-card rounded-2xl border border-ink/10 shadow-sm p-5 h-full flex flex-col"
    >
      <h2 className="text-sm font-semibold text-ink mb-3">Your Creator Score</h2>

      {/* Score + Progress bar */}
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-4xl md:text-5xl font-heading font-bold tracking-tight text-ink">
          <AnimatedCounter value={score} />
        </span>
        <span className="text-ink-light text-sm">/ {maxScore}</span>
      </div>

      <div className="w-full h-3 rounded-full bg-ink/10 overflow-hidden mb-2">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${fillPercent}%` }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #A855F7, #6366F1)' }}
        >
          <span className="absolute inset-0 animate-pulse opacity-30 bg-white rounded-full" />
        </motion.div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <p className="text-xs text-green-dark font-medium">
          <TrendingUp className="w-3.5 h-3.5 inline mr-0.5" /> +{monthlyChange} points this month
        </p>
      </div>

      {/* Mini stats row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pb-4 border-b border-ink/5">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center sm:text-left">
            <p className="text-[10px] text-ink-light uppercase tracking-wider mb-0.5">
              {stat.label}
            </p>
            <p className="text-xs font-semibold text-ink flex items-center gap-0.5 justify-center sm:justify-start">
              {'showTrendIcon' in stat && stat.showTrendIcon && <TrendingUp className="w-3 h-3" />}
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* ── Mascot Carousel Section ── */}
      <div className="flex-1 flex flex-col items-center justify-center pt-4">
        {/* Carousel with arrows */}
        <div className="flex items-center gap-2 w-full justify-center">
          {/* Left arrow */}
          <button
            type="button"
            onClick={() => setViewIndex((i) => Math.max(0, i - 1))}
            disabled={viewIndex === 0}
            className="p-1.5 rounded-full hover:bg-ink/5 transition-colors cursor-pointer disabled:opacity-20 disabled:cursor-default shrink-0"
            aria-label="Previous level"
          >
            <ChevronLeft className="w-4 h-4 text-ink-light" />
          </button>

          {/* Mascot display area */}
          <div className="relative flex flex-col items-center" style={{ minHeight: 100, width: 100 }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={viewIndex}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col items-center"
              >
                {/* Mascot with float or lock overlay */}
                <motion.div
                  animate={isViewUnlocked ? { y: [0, -5, 0] } : {}}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative"
                >
                  {/* Glow */}
                  {isViewUnlocked && (
                    <div
                      className="absolute inset-0 rounded-full blur-xl opacity-20"
                      style={{ background: viewLevel.color, transform: 'scale(1.4)' }}
                    />
                  )}
                  <div className="relative" style={{ opacity: isViewUnlocked ? 1 : 0.35, filter: isViewUnlocked ? 'none' : 'grayscale(0.8)' }}>
                    <ViewMascot size={80} />
                  </div>
                  {/* Lock overlay for future levels */}
                  {!isViewUnlocked && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm border border-ink/10 flex items-center justify-center shadow-sm">
                        <Lock className="w-3.5 h-3.5 text-ink-light" />
                      </div>
                    </div>
                  )}
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right arrow */}
          <button
            type="button"
            onClick={() => setViewIndex((i) => Math.min(levels.length - 1, i + 1))}
            disabled={viewIndex === levels.length - 1}
            className="p-1.5 rounded-full hover:bg-ink/5 transition-colors cursor-pointer disabled:opacity-20 disabled:cursor-default shrink-0"
            aria-label="Next level"
          >
            <ChevronRight className="w-4 h-4 text-ink-light" />
          </button>
        </div>

        {/* Dots indicator */}
        <div className="flex items-center gap-1.5 mt-2">
          {levels.map((lvl, i) => (
            <button
              key={lvl.label}
              type="button"
              onClick={() => setViewIndex(i)}
              className="cursor-pointer"
              aria-label={`View ${lvl.label}`}
            >
              <div
                className="rounded-full transition-all duration-200"
                style={{
                  width: i === viewIndex ? 16 : 6,
                  height: 6,
                  background: i === viewIndex
                    ? lvl.color
                    : score >= lvl.min
                      ? `${lvl.color}40`
                      : '#E2E8F0',
                }}
              />
            </button>
          ))}
        </div>

        {/* Level name badge */}
        <div
          className="mt-2 px-3 py-1 rounded-full text-xs font-bold text-white flex items-center gap-1.5"
          style={{ background: isViewUnlocked ? viewLevel.color : '#94A3B8' }}
        >
          {!isViewUnlocked && <Lock className="w-3 h-3" />}
          {viewLevel.label}
          {isViewCurrent && <span className="text-white/70 text-[9px] ml-0.5">YOU</span>}
        </div>

        {/* Progress to next level (only when viewing current) */}
        {isViewCurrent && next && (
          <div className="mt-2.5 w-full max-w-[180px]">
            <div className="w-full h-2 rounded-full bg-ink/5 overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${levelProgress}%` }}
                transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }}
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${current.color}, ${next.color})` }}
              />
            </div>
            <p className="text-[10px] text-ink-light text-center mt-1">
              <span className="font-semibold text-ink">{next.min - score}</span> points to <span className="font-semibold" style={{ color: next.color }}>{next.label}</span>
            </p>
          </div>
        )}

        {/* Unlocks at X (when viewing locked level) */}
        {!isViewUnlocked && (
          <p className="text-[10px] text-ink-light text-center mt-2">
            Unlocks at <span className="font-semibold text-ink">{viewLevel.min}</span> points
          </p>
        )}

        {/* Description */}
        <p className="text-[11px] text-ink-light text-center mt-1.5 leading-relaxed max-w-[220px]">
          {isViewUnlocked
            ? viewLevel.description
            : `Score ${viewLevel.min} points to unlock this level and meet the ${viewLevel.label}!`
          }
        </p>
      </div>
    </motion.div>
  );
}
