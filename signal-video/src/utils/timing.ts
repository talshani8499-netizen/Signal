export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION = 900;

export const BEATS = {
  hook: { from: 0, duration: 90 },
  numbers: { from: 90, duration: 210 },
  signal: { from: 300, duration: 240 },
  promise: { from: 540, duration: 210 },
  cta: { from: 750, duration: 150 },
} as const;
