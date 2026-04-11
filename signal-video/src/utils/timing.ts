export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION = 900;

export const BEATS = {
  hook: { from: 0, duration: 120 },
  analysis: { from: 120, duration: 180 },
  compare: { from: 300, duration: 240 },
  promise: { from: 540, duration: 210 },
  cta: { from: 750, duration: 150 },
} as const;

export const THUMBNAILS = [
  'find-twins-1.jpg',
  'find-twins-2.jpg',
  'find-twins-3.jpg',
  'find-twins-4.jpg',
  'winning-twins-1.jpg',
  'winning-twins-2.jpg',
  'winning-twins-3.jpg',
  'winning-twins-4.jpg',
  'winning-twins-5.jpg',
  'what-winners-do-1.jpg',
  'what-winners-do-2.jpg',
  'what-winners-do-3.jpg',
  'signal-analysis-1.jpg',
] as const;
