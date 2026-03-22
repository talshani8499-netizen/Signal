import React, { useEffect, useState } from "react";
import { motion, animate } from "motion/react";

type ScreenType = "analysis" | "trends" | "ideas";

interface ShowcaseScreenProps {
  readonly screen: ScreenType;
  readonly compact?: boolean;
}

const AnimatedPercent: React.FC<{ readonly target: number }> = ({ target }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const controls = animate(0, target, {
      duration: 1.5,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [target]);

  return <span>{value}%</span>;
};

const AnalysisScreen: React.FC<{ readonly compact: boolean }> = ({ compact }) => {
  if (compact) {
    return (
      <div className="flex flex-col items-center gap-2 py-4">
        <div className="text-2xl font-bold text-lilac-dark">
          <AnimatedPercent target={94} /> match
        </div>
        <p className="text-sm text-ink-light font-medium">
          See what winners do differently
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h3 className="text-lg font-serif font-bold text-ink">
        See what winners do differently
      </h3>
      <div className="flex items-center gap-4 w-full max-w-xs">
        <div className="w-20 h-28 rounded-lg bg-zinc-200 overflow-hidden shadow-sm">
          <div className="w-full h-full bg-gradient-to-br from-zinc-300 to-zinc-200 flex items-center justify-center text-xs text-zinc-500">
            Your Reel
          </div>
        </div>
        <div className="flex flex-col items-center gap-1">
          <div className="text-3xl font-bold text-lilac-dark">
            <AnimatedPercent target={94} />
          </div>
          <span className="text-xs text-ink-light">match</span>
        </div>
        <div className="w-20 h-28 rounded-lg bg-zinc-200 overflow-hidden shadow-sm">
          <div className="w-full h-full bg-gradient-to-br from-purple-100 to-purple-50 flex items-center justify-center text-xs text-lilac-dark">
            {"\u{1F3C6}"} Winner
          </div>
        </div>
      </div>
      <div className="inline-flex items-center gap-1 bg-amber/20 text-amber-dark rounded-full px-3 py-1.5 text-xs font-medium">
        {"\u{1F3C6}"} Top 18% in E-commerce
      </div>
    </div>
  );
};

const TrendsScreen: React.FC<{ readonly compact: boolean }> = ({ compact }) => {
  const trends = [
    { emoji: "\u{1F4C8}", label: "Before/After Reveals", status: "Hot", niche: "E-commerce" },
    { emoji: "\u{1F3B5}", label: "Lo-fi + Voiceover", status: "Rising", niche: "Lifestyle" },
    { emoji: "\u{1F195}", label: "ASMR Product Demos", status: "New", niche: "Beauty" },
  ];

  if (compact) {
    return (
      <div className="flex flex-col items-center gap-2 py-4">
        <div className="flex items-center gap-2">
          {trends.map((t) => (
            <span
              key={t.label}
              className="text-sm bg-lilac/40 text-lilac-dark rounded-full px-3 py-1 font-medium"
            >
              {t.emoji}
            </span>
          ))}
        </div>
        <p className="text-sm text-ink-light font-medium">
          Trends that are working right now
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h3 className="text-lg font-serif font-bold text-ink">
        Trends that are working right now
      </h3>
      <div className="flex flex-col gap-2.5 w-full max-w-xs">
        {trends.map((trend) => (
          <div
            key={trend.label}
            className="flex items-center justify-between bg-white rounded-xl border border-ink/5 px-4 py-3 shadow-sm"
          >
            <div className="flex items-center gap-2">
              <span className="text-base">{trend.emoji}</span>
              <span className="text-sm font-medium text-ink">{trend.label}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-ink-light">{trend.niche}</span>
              <span
                className={`text-[10px] font-semibold rounded-full px-2 py-0.5 ${
                  trend.status === "Hot"
                    ? "bg-red/10 text-red-dark"
                    : trend.status === "Rising"
                      ? "bg-amber/10 text-amber-dark"
                      : "bg-blue/10 text-blue-dark"
                }`}
              >
                {trend.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const IdeasScreen: React.FC<{ readonly compact: boolean }> = ({ compact }) => {
  const cards = [
    { stage: "\u{1F4A1} New", title: "POV: Your morning routine but make it aesthetic" },
    { stage: "\u{1F4DD} Draft", title: "3 things I wish I knew about lighting" },
    { stage: "\u{2705} Approved", title: "Before/after room transformation" },
  ];

  if (compact) {
    return (
      <div className="flex flex-col items-center gap-2 py-4">
        <div className="flex items-center gap-1">
          <span className="text-xs bg-blue/10 text-blue-dark rounded-full px-2.5 py-1 font-medium">
            {"\u{1F4A1}"}
          </span>
          <span className="text-ink-light">{"\u{2192}"}</span>
          <span className="text-xs bg-amber/10 text-amber-dark rounded-full px-2.5 py-1 font-medium">
            {"\u{1F4DD}"}
          </span>
          <span className="text-ink-light">{"\u{2192}"}</span>
          <span className="text-xs bg-green/10 text-green-dark rounded-full px-2.5 py-1 font-medium">
            {"\u{2705}"}
          </span>
        </div>
        <p className="text-sm text-ink-light font-medium">
          From idea to viral reel
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h3 className="text-lg font-serif font-bold text-ink">
        From idea to viral reel
      </h3>
      <div className="flex gap-2.5 w-full max-w-sm">
        {cards.map((card) => (
          <div
            key={card.stage}
            className="flex-1 flex flex-col gap-2 bg-white rounded-xl border border-ink/5 p-3 shadow-sm"
          >
            <span className="text-[10px] font-semibold text-ink-light uppercase tracking-wide">
              {card.stage}
            </span>
            <p className="text-xs text-ink leading-relaxed">{card.title}</p>
          </div>
        ))}
      </div>
      <div className="w-full max-w-sm bg-white rounded-xl border border-lilac-dark/20 p-3 shadow-sm">
        <p className="text-xs font-medium text-lilac-dark mb-1">
          {"\u{1F3AC}"} Hook: &ldquo;Stop scrolling if you want more views&rdquo;
        </p>
        <p className="text-[11px] text-ink-light leading-relaxed line-clamp-2">
          Script: Open with the hook over b-roll. Cut to face-to-camera with tip #1...
        </p>
      </div>
    </div>
  );
};

const ShowcaseScreen: React.FC<ShowcaseScreenProps> = ({
  screen,
  compact = false,
}) => {
  const screens: Record<ScreenType, React.ReactNode> = {
    analysis: <AnalysisScreen compact={compact} />,
    trends: <TrendsScreen compact={compact} />,
    ideas: <IdeasScreen compact={compact} />,
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="w-full"
    >
      {screens[screen]}
    </motion.div>
  );
};

export default ShowcaseScreen;
