import React, { useState, useEffect, useCallback, useRef } from "react";
import { motion, useMotionValue, AnimatePresence } from "motion/react";
import ShowcaseScreen from "@/src/components/auth/ShowcaseScreen";

const SCREENS = ["analysis", "trends", "ideas"] as const;
type ScreenType = (typeof SCREENS)[number];

interface InteractiveShowcaseProps {
  readonly compact?: boolean;
}

const InteractiveShowcase: React.FC<InteractiveShowcaseProps> = ({
  compact = false,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const dragX = useMotionValue(0);

  const desktopInterval = 5000;
  const mobileInterval = 4000;
  const interval = compact ? mobileInterval : desktopInterval;

  const startAutoRotate = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCREENS.length);
    }, interval);
  }, [interval]);

  useEffect(() => {
    startAutoRotate();
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [startAutoRotate]);

  const goToScreen = useCallback(
    (index: number) => {
      setActiveIndex(index);
      startAutoRotate();
    },
    [startAutoRotate]
  );

  const handleDragEnd = useCallback(
    (_: unknown, info: { offset: { x: number }; velocity: { x: number } }) => {
      const threshold = 50;
      const velocity = info.velocity.x;
      const offset = info.offset.x;

      if (offset < -threshold || velocity < -500) {
        goToScreen((activeIndex + 1) % SCREENS.length);
      } else if (offset > threshold || velocity > 500) {
        goToScreen((activeIndex - 1 + SCREENS.length) % SCREENS.length);
      }
    },
    [activeIndex, goToScreen]
  );

  return (
    <div
      className={`relative w-full overflow-hidden rounded-2xl bg-warm-bg border border-ink/5 ${
        compact ? "h-[200px]" : ""
      }`}
    >
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.2}
        onDragEnd={handleDragEnd}
        style={{ x: dragX }}
        className="w-full touch-pan-y"
      >
        <AnimatePresence mode="wait">
          <ShowcaseScreen
            key={SCREENS[activeIndex]}
            screen={SCREENS[activeIndex]}
            compact={compact}
          />
        </AnimatePresence>
      </motion.div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-2 pb-3">
        {SCREENS.map((_, index) => (
          <button
            key={index}
            onClick={() => goToScreen(index)}
            aria-label={`Go to screen ${index + 1}`}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              index === activeIndex
                ? "bg-lilac-dark w-4"
                : "bg-ink/20 hover:bg-ink/40"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default InteractiveShowcase;
