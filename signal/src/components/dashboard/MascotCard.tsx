import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Lock } from 'lucide-react';
import { mockCreatorScore } from '@/src/data/mockDashboardData';

const levels = [
  { min: 0,  label: 'Baby Penguin',   color: '#94A3B8' },
  { min: 20, label: 'Curious Fox',    color: '#F59E0B' },
  { min: 40, label: 'Rising Dolphin', color: '#0EA5E9' },
  { min: 60, label: 'Bold Chameleon', color: '#8B5CF6' },
  { min: 80, label: 'Thunder Eagle',  color: '#6366F1' },
  { min: 95, label: 'Golden Lion',    color: '#D97706' },
] as const;

function P({ s }: { readonly s: number }) { return <svg width={s} height={s} viewBox="0 0 100 100" fill="none"><ellipse cx="50" cy="58" rx="28" ry="32" fill="#334155"/><ellipse cx="50" cy="60" rx="20" ry="24" fill="#F8FAFC"/><circle cx="50" cy="38" r="22" fill="#334155"/><circle cx="42" cy="34" r="4.5" fill="white"/><circle cx="58" cy="34" r="4.5" fill="white"/><circle cx="43" cy="33.5" r="2.5" fill="#1E293B"/><circle cx="59" cy="33.5" r="2.5" fill="#1E293B"/><circle cx="44" cy="32.5" r="1" fill="white"/><circle cx="60" cy="32.5" r="1" fill="white"/><ellipse cx="50" cy="40" rx="3.5" ry="2" fill="#F59E0B"/><circle cx="38" cy="44" r="5" fill="#FCA5A5" opacity="0.5"/><circle cx="62" cy="44" r="5" fill="#FCA5A5" opacity="0.5"/></svg>; }
function F({ s }: { readonly s: number }) { return <svg width={s} height={s} viewBox="0 0 100 100" fill="none"><polygon points="28,25 38,5 48,30" fill="#EA580C"/><polygon points="72,25 62,5 52,30" fill="#EA580C"/><ellipse cx="50" cy="55" rx="26" ry="30" fill="#EA580C"/><ellipse cx="50" cy="62" rx="16" ry="18" fill="#FFF7ED"/><circle cx="50" cy="40" r="22" fill="#EA580C"/><ellipse cx="50" cy="44" rx="14" ry="10" fill="#FFF7ED"/><circle cx="42" cy="36" r="4" fill="white"/><circle cx="58" cy="36" r="4" fill="white"/><circle cx="43" cy="35.5" r="2.5" fill="#431407"/><circle cx="59" cy="35.5" r="2.5" fill="#431407"/><ellipse cx="50" cy="43" rx="3" ry="2" fill="#1E293B"/></svg>; }
function D({ s }: { readonly s: number }) { return <svg width={s} height={s} viewBox="0 0 100 100" fill="none"><ellipse cx="50" cy="52" rx="22" ry="30" fill="#0284C7"/><ellipse cx="50" cy="56" rx="16" ry="22" fill="#BAE6FD"/><circle cx="50" cy="34" r="18" fill="#0284C7"/><circle cx="42" cy="32" r="3.5" fill="white"/><circle cx="58" cy="32" r="3.5" fill="white"/><circle cx="43" cy="31.5" r="2" fill="#0C4A6E"/><circle cx="59" cy="31.5" r="2" fill="#0C4A6E"/><path d="M45 40 Q50 43 55 40" stroke="#0C4A6E" strokeWidth="1.5" fill="none" strokeLinecap="round"/></svg>; }
function C({ s }: { readonly s: number }) { return <svg width={s} height={s} viewBox="0 0 100 100" fill="none"><ellipse cx="52" cy="55" rx="24" ry="22" fill="#7C3AED"/><circle cx="48" cy="38" r="20" fill="#8B5CF6"/><circle cx="48" cy="36" r="13" fill="#A78BFA"/><circle cx="48" cy="34" r="8" fill="white"/><circle cx="49" cy="33" r="5" fill="#4C1D95"/><circle cx="50.5" cy="32" r="2" fill="white"/><path d="M75 70 C78 70,82 66,80 62 C78 58,84 54,88 56" stroke="#7C3AED" strokeWidth="5" fill="none" strokeLinecap="round"/><circle cx="38" cy="55" r="4" fill="#C4B5FD" opacity="0.6"/></svg>; }
function E({ s }: { readonly s: number }) { return <svg width={s} height={s} viewBox="0 0 100 100" fill="none"><ellipse cx="50" cy="58" rx="20" ry="24" fill="#4338CA"/><ellipse cx="50" cy="62" rx="14" ry="16" fill="#E0E7FF"/><circle cx="50" cy="36" r="18" fill="#4338CA"/><path d="M50 18 L46 28 L54 28 Z" fill="#F59E0B"/><circle cx="42" cy="34" r="4" fill="white"/><circle cx="58" cy="34" r="4" fill="white"/><circle cx="43" cy="33.5" r="2.5" fill="#1E1B4B"/><circle cx="59" cy="33.5" r="2.5" fill="#1E1B4B"/><path d="M20 45 Q10 30 30 50" fill="#4338CA"/><path d="M80 45 Q90 30 70 50" fill="#4338CA"/></svg>; }
function L({ s }: { readonly s: number }) { return <svg width={s} height={s} viewBox="0 0 100 100" fill="none"><circle cx="50" cy="42" r="30" fill="#D97706"/><circle cx="50" cy="42" r="28" fill="#FBBF24" opacity="0.5"/><circle cx="50" cy="44" r="20" fill="#F59E0B"/><ellipse cx="50" cy="58" rx="18" ry="22" fill="#F59E0B"/><ellipse cx="50" cy="62" rx="12" ry="14" fill="#FEF3C7"/><circle cx="43" cy="40" r="3.5" fill="white"/><circle cx="57" cy="40" r="3.5" fill="white"/><circle cx="44" cy="39.5" r="2" fill="#451A03"/><circle cx="58" cy="39.5" r="2" fill="#451A03"/><ellipse cx="50" cy="47" rx="3.5" ry="2.5" fill="#92400E"/></svg>; }

const mascots = [P, F, D, C, E, L];

function getCurIdx(score: number) {
  for (let i = levels.length - 1; i >= 0; i--) { if (score >= levels[i].min) return i; }
  return 0;
}

export function MascotCard() {
  const score = mockCreatorScore.score;
  const curIdx = getCurIdx(score);
  const [vi, setVi] = useState(curIdx);
  const lvl = levels[vi];
  const M = mascots[vi];
  const ok = score >= lvl.min;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.05 }}
      className="bg-card rounded-xl border border-ink/10 shadow-sm h-fit flex flex-col items-center justify-center py-3 relative overflow-visible"
    >
      {/* Left arrow — floating outside card edge */}
      <button
        type="button"
        onClick={() => setVi(i => Math.max(0, i - 1))}
        disabled={vi === 0}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 z-10 w-6 h-6 rounded-full bg-card border border-ink/10 shadow flex items-center justify-center cursor-pointer disabled:opacity-20 hover:shadow-md transition-shadow"
      >
        <ChevronLeft className="w-3.5 h-3.5 text-ink" />
      </button>

      {/* Mascot — fills almost the entire card */}
      <div className="flex-1 flex items-center justify-center min-h-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={vi}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.15 }}
          >
            <motion.div
              animate={ok ? { y: [0, -4, 0] } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="relative"
            >
              {ok && (
                <div
                  className="absolute inset-0 rounded-full blur-xl opacity-15"
                  style={{ background: lvl.color, transform: 'scale(1.5)' }}
                />
              )}
              <div style={{ opacity: ok ? 1 : 0.25, filter: ok ? 'none' : 'grayscale(0.8)' }}>
                <M s={120} />
              </div>
              {!ok && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 rounded-full bg-card/90 border border-ink/10 flex items-center justify-center">
                    <Lock className="w-4 h-4 text-ink-light" />
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Level name */}
      <p className="text-sm font-bold text-center" style={{ color: ok ? lvl.color : '#94A3B8' }}>
        {lvl.label}
      </p>

      {/* Right arrow — floating outside card edge */}
      <button
        type="button"
        onClick={() => setVi(i => Math.min(levels.length - 1, i + 1))}
        disabled={vi === levels.length - 1}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-6 h-6 rounded-full bg-card border border-ink/10 shadow flex items-center justify-center cursor-pointer disabled:opacity-20 hover:shadow-md transition-shadow"
      >
        <ChevronRight className="w-3.5 h-3.5 text-ink" />
      </button>
    </motion.div>
  );
}
