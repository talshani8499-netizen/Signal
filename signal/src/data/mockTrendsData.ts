import type { TrendCard, TrendReel } from '@/src/types/Trend';

export const mockSpotlight: TrendCard = {
  id: 'spotlight-001',
  status: 'hot',
  freshness: 'new-today',
  title: 'Before/After Reveals are dominating this week',
  niche: 'ecommerce',
  dataInsight: '78% of top performers used this format in the last 7 days',
  exampleReels: [
    { id: 'sr-1', thumbnailUrl: 'https://picsum.photos/seed/spot1/400/300', viewCount: 542000, likeRate: 9.1 },
    { id: 'sr-2', thumbnailUrl: 'https://picsum.photos/seed/spot2/400/300', viewCount: 398000, likeRate: 8.4 },
    { id: 'sr-3', thumbnailUrl: 'https://picsum.photos/seed/spot3/400/300', viewCount: 267000, likeRate: 7.8 },
    { id: 'sr-4', thumbnailUrl: 'https://picsum.photos/seed/spot4/400/300', viewCount: 189000, likeRate: 7.2 },
  ],
  ctaLabel: 'Explore This Trend',
};

export const mockRisingTrends: readonly TrendCard[] = [
  {
    id: 'rising-001',
    status: 'rising',
    freshness: 'current',
    title: 'POV-style product unboxings with ASMR audio',
    niche: 'ecommerce',
    dataInsight: '63% increase in engagement over last 14 days',
    exampleReels: [
      { id: 'rr-1', thumbnailUrl: 'https://picsum.photos/seed/trend1/400/300', viewCount: 312000, likeRate: 7.5 },
      { id: 'rr-2', thumbnailUrl: 'https://picsum.photos/seed/trend2/400/300', viewCount: 245000, likeRate: 6.9 },
    ],
    ctaLabel: 'Use This Trend',
  },
  {
    id: 'rising-002',
    status: 'hot',
    freshness: 'new-today',
    title: '"Day in My Life" vlogs with product integration',
    niche: 'ecommerce',
    dataInsight: '5.2x more saves than standard product demos',
    exampleReels: [
      { id: 'rr-3', thumbnailUrl: 'https://picsum.photos/seed/trend3/400/300', viewCount: 478000, likeRate: 8.1 },
      { id: 'rr-4', thumbnailUrl: 'https://picsum.photos/seed/trend4/400/300', viewCount: 356000, likeRate: 7.3 },
    ],
    ctaLabel: 'Use This Trend',
  },
  {
    id: 'rising-003',
    status: 'new',
    freshness: 'new-today',
    title: 'Split-screen comparison reels (expectation vs reality)',
    niche: 'ecommerce',
    dataInsight: 'New format gaining traction with 42% completion rate',
    exampleReels: [
      { id: 'rr-5', thumbnailUrl: 'https://picsum.photos/seed/trend5/400/300', viewCount: 198000, likeRate: 6.4 },
      { id: 'rr-6', thumbnailUrl: 'https://picsum.photos/seed/trend6/400/300', viewCount: 167000, likeRate: 5.8 },
    ],
    ctaLabel: 'Use This Trend',
  },
] as const;

export const mockAudioTrends: readonly TrendCard[] = [
  {
    id: 'audio-001',
    status: 'hot',
    freshness: 'current',
    title: 'Original Sound - "That feeling when your order arrives"',
    niche: 'ecommerce',
    dataInsight: 'Used in 12.4K reels this week, up 340% from last week',
    exampleReels: [
      { id: 'ar-1', thumbnailUrl: 'https://picsum.photos/seed/audio1/400/300', viewCount: 890000, likeRate: 9.4 },
      { id: 'ar-2', thumbnailUrl: 'https://picsum.photos/seed/audio2/400/300', viewCount: 567000, likeRate: 8.2 },
    ],
    ctaLabel: 'Use This Sound',
  },
  {
    id: 'audio-002',
    status: 'rising',
    freshness: 'new-today',
    title: 'Lofi Chill Beat #47 - Aesthetic product showcase music',
    niche: 'ecommerce',
    dataInsight: 'Used in 8.1K reels this week, associated with 31% higher saves',
    exampleReels: [
      { id: 'ar-3', thumbnailUrl: 'https://picsum.photos/seed/audio3/400/300', viewCount: 423000, likeRate: 7.6 },
      { id: 'ar-4', thumbnailUrl: 'https://picsum.photos/seed/audio4/400/300', viewCount: 312000, likeRate: 7.1 },
    ],
    ctaLabel: 'Use This Sound',
  },
  {
    id: 'audio-003',
    status: 'rising',
    freshness: 'active',
    title: 'Voiceover narration with subtle background beat',
    niche: 'ecommerce',
    dataInsight: 'Used in 5.7K reels this week, 2.1x higher comment rate',
    exampleReels: [
      { id: 'ar-5', thumbnailUrl: 'https://picsum.photos/seed/audio5/400/300', viewCount: 234000, likeRate: 6.8 },
      { id: 'ar-6', thumbnailUrl: 'https://picsum.photos/seed/audio6/400/300', viewCount: 189000, likeRate: 6.3 },
    ],
    ctaLabel: 'Use This Sound',
  },
] as const;

export const mockHookPatterns: readonly TrendCard[] = [
  {
    id: 'hook-001',
    status: 'hot',
    freshness: 'current',
    title: 'The "Wait for it" pause at 0:03',
    niche: 'ecommerce',
    dataInsight: '91% of top performers use a deliberate pause between 0:02-0:04',
    exampleReels: [
      { id: 'hr-1', thumbnailUrl: 'https://picsum.photos/seed/hook1/400/300', viewCount: 678000, likeRate: 8.9 },
      { id: 'hr-2', thumbnailUrl: 'https://picsum.photos/seed/hook2/400/300', viewCount: 445000, likeRate: 7.7 },
    ],
    ctaLabel: 'Use This Hook',
  },
  {
    id: 'hook-002',
    status: 'rising',
    freshness: 'new-today',
    title: 'Text overlay question hook ("Would you try this?")',
    niche: 'ecommerce',
    dataInsight: '3.4x more comments when opening with a direct question',
    exampleReels: [
      { id: 'hr-3', thumbnailUrl: 'https://picsum.photos/seed/hook3/400/300', viewCount: 356000, likeRate: 7.2 },
      { id: 'hr-4', thumbnailUrl: 'https://picsum.photos/seed/hook4/400/300', viewCount: 289000, likeRate: 6.8 },
    ],
    ctaLabel: 'Use This Hook',
  },
  {
    id: 'hook-003',
    status: 'new',
    freshness: 'active',
    title: 'Zoom-in reveal from blurred background',
    niche: 'ecommerce',
    dataInsight: 'New technique with 67% higher watch-through than static opens',
    exampleReels: [
      { id: 'hr-5', thumbnailUrl: 'https://picsum.photos/seed/hook5/400/300', viewCount: 198000, likeRate: 6.5 },
      { id: 'hr-6', thumbnailUrl: 'https://picsum.photos/seed/hook6/400/300', viewCount: 156000, likeRate: 5.9 },
    ],
    ctaLabel: 'Use This Hook',
  },
] as const;

export interface OptimalSpec {
  readonly label: string;
  readonly value: string;
  readonly description: string;
}

export const mockOptimalSpecs: readonly OptimalSpec[] = [
  {
    label: 'Optimal Length',
    value: '7-15 seconds',
    description: 'Reels in this range get 2.3x more completions in your niche',
  },
  {
    label: 'Aspect Ratio',
    value: '9:16 vertical',
    description: 'Full-screen vertical gets 41% more engagement than square',
  },
  {
    label: 'Caption Length',
    value: '50-80 characters',
    description: 'Short, punchy captions drive 28% more shares',
  },
] as const;

export const mockTopPerformers: readonly TrendReel[] = [
  { id: 'tp-1', thumbnailUrl: 'https://picsum.photos/seed/top1/400/300', viewCount: 1240000, likeRate: 9.8 },
  { id: 'tp-2', thumbnailUrl: 'https://picsum.photos/seed/top2/400/300', viewCount: 987000, likeRate: 9.4 },
  { id: 'tp-3', thumbnailUrl: 'https://picsum.photos/seed/top3/400/300', viewCount: 876000, likeRate: 9.1 },
  { id: 'tp-4', thumbnailUrl: 'https://picsum.photos/seed/top4/400/300', viewCount: 754000, likeRate: 8.7 },
  { id: 'tp-5', thumbnailUrl: 'https://picsum.photos/seed/top5/400/300', viewCount: 643000, likeRate: 8.3 },
  { id: 'tp-6', thumbnailUrl: 'https://picsum.photos/seed/top6/400/300', viewCount: 589000, likeRate: 8.0 },
  { id: 'tp-7', thumbnailUrl: 'https://picsum.photos/seed/top7/400/300', viewCount: 512000, likeRate: 7.6 },
  { id: 'tp-8', thumbnailUrl: 'https://picsum.photos/seed/top8/400/300', viewCount: 478000, likeRate: 7.2 },
  { id: 'tp-9', thumbnailUrl: 'https://picsum.photos/seed/top9/400/300', viewCount: 423000, likeRate: 6.9 },
  { id: 'tp-10', thumbnailUrl: 'https://picsum.photos/seed/top10/400/300', viewCount: 398000, likeRate: 6.5 },
] as const;
