export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const TOTAL_DURATION = 900; // 30 seconds at 30fps

export const BEATS = {
  flood:  { from: 0,   duration: 150 },
  scan:   { from: 150, duration: 210 },
  reveal: { from: 360, duration: 330 },
  cta:    { from: 690, duration: 210 },
} as const;

// Thumbnail filenames in public/thumbnails/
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

// Reel video filenames in public/reels/
export const REELS = [
  'reel-food.mp4',
  'reel-floor.mp4',
  'reel-trapdoor.mp4',
] as const;

// Comparison pairs: [loser, winner]
export const COMPARISON_PAIRS: ReadonlyArray<readonly [string, string]> = [
  ['find-twins-1.jpg', 'winning-twins-1.jpg'],
  ['find-twins-3.jpg', 'winning-twins-3.jpg'],
] as const;

// Badge labels per comparison pair: [loserLabels, winnerLabels]
export const BADGE_PAIRS: ReadonlyArray<readonly [readonly [string, string], readonly [string, string]]> = [
  [['Weak Open', 'Late Caption'], ['Strong Hook', 'Text Timing']],
  [['No Audio Sync', 'Low Energy'], ['Audio Match', 'High Retention']],
] as const;
