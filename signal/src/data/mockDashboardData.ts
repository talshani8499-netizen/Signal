import type { NicheType } from '@/src/types/User';

export interface DashboardAnalysis {
  readonly id: string;
  readonly title: string;
  readonly niche: NicheType;
  readonly percentile: number;
  readonly date: string;
  readonly thumbnailUrl: string;
}

export interface CreatorScoreData {
  readonly score: number;
  readonly maxScore: number;
  readonly monthlyChange: number;
  readonly analysesDone: number;
  readonly avgPercentile: number;
  readonly bestPercentile: number;
  readonly bestNiche: NicheType;
  readonly trend: 'improving' | 'stable' | 'declining';
}

export interface StreakData {
  readonly weeks: number;
  readonly targetWeeks: number;
  readonly analysesDone: number;
}

export interface NicheInsight {
  readonly id: string;
  readonly icon: string;
  readonly category: string;
  readonly title: string;
  readonly description: string;
}

export const mockCreatorScore: CreatorScoreData = {
  score: 72,
  maxScore: 100,
  monthlyChange: 8,
  analysesDone: 7,
  avgPercentile: 69,
  bestPercentile: 88,
  bestNiche: 'ecommerce',
  trend: 'improving',
};

export const mockStreak: StreakData = {
  weeks: 4,
  targetWeeks: 5,
  analysesDone: 7,
};

export const mockRecentAnalyses: readonly DashboardAnalysis[] = [
  {
    id: 'a1',
    title: 'Top 5 dropshipping products for Q4',
    niche: 'ecommerce',
    percentile: 88,
    date: '2 hours ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash1/400/300',
  },
  {
    id: 'a2',
    title: 'Morning routine that actually works',
    niche: 'fitness',
    percentile: 45,
    date: 'Yesterday',
    thumbnailUrl: 'https://picsum.photos/seed/dash2/400/300',
  },
  {
    id: 'a3',
    title: 'Skincare mistakes everyone makes',
    niche: 'beauty',
    percentile: 91,
    date: '3 days ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash3/400/300',
  },
  {
    id: 'a4',
    title: 'NYC Apartment Tour under $3k',
    niche: 'real-estate',
    percentile: 62,
    date: '1 week ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash4/400/300',
  },
  {
    id: 'a5',
    title: 'High protein meal prep ideas',
    niche: 'food',
    percentile: 22,
    date: '1 week ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash5/400/300',
  },
];

export const mockNicheInsights: readonly NicheInsight[] = [
  {
    id: 'ni1',
    icon: 'ruler',
    category: 'Format Trend',
    title: 'Short-form outperforms by 2.3x',
    description:
      'Reels under 15 seconds are getting 2.3x more engagement than 30s+ in your niche this week.',
  },
  {
    id: 'ni2',
    icon: 'anchor',
    category: 'Hook Trend',
    title: '"Did you know..." hooks are surging',
    description:
      'Question-based hooks saw a 47% increase in retention rate compared to statement openers.',
  },
  {
    id: 'ni3',
    icon: 'music',
    category: 'Audio Trend',
    title: 'Lo-fi beats dominate top reels',
    description:
      'Chill lo-fi background tracks appear in 68% of top-performing e-commerce reels this week.',
  },
];

export const mockNichePulse: readonly { readonly title: string; readonly description: string; readonly tag: string }[] = [
  {
    title: 'Split-screen comparisons are surging',
    description:
      'Reels using side-by-side product comparisons are seeing 2.3x more saves this week.',
    tag: 'Format Trend',
  },
  {
    title: '"Stop scrolling if you..." hooks dominate',
    description:
      'Direct-address hooks outperform question hooks by 40% for product-focused reels.',
    tag: 'Hook Pattern',
  },
  {
    title: 'Lo-fi beats + voiceover = high retention',
    description:
      'Calm background music paired with confident voiceover is the top audio combo this week.',
    tag: 'Audio Trend',
  },
];

export const mockAnalysesHistory: readonly DashboardAnalysis[] = [
  ...mockRecentAnalyses,
  {
    id: 'a6',
    title: 'My morning routine as an ecom founder',
    niche: 'ecommerce',
    percentile: 34,
    date: '2 weeks ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash6/400/300',
  },
  {
    id: 'a7',
    title: 'Product photography tips for beginners',
    niche: 'ecommerce',
    percentile: 88,
    date: '2 weeks ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash7/400/300',
  },
  {
    id: 'a8',
    title: 'Stop doing this with your product pages',
    niche: 'ecommerce',
    percentile: 71,
    date: '3 weeks ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash8/400/300',
  },
  {
    id: 'a9',
    title: 'TikTok vs Reels: which converts better?',
    niche: 'ecommerce',
    percentile: 55,
    date: '3 weeks ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash9/400/300',
  },
  {
    id: 'a10',
    title: 'I tested 50 hooks — here is what worked',
    niche: 'ecommerce',
    percentile: 94,
    date: '1 month ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash10/400/300',
  },
  {
    id: 'a11',
    title: 'Dropshipping in 2026: still worth it?',
    niche: 'ecommerce',
    percentile: 19,
    date: '1 month ago',
    thumbnailUrl: 'https://picsum.photos/seed/dash11/400/300',
  },
];
