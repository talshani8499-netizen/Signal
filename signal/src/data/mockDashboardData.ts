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
    icon: '\u{1F4CF}',
    category: 'Format Trend',
    title: 'Short-form outperforms by 2.3x',
    description:
      'Reels under 15 seconds are getting 2.3x more engagement than 30s+ in your niche this week.',
  },
  {
    id: 'ni2',
    icon: '\u{1FA9D}',
    category: 'Hook Trend',
    title: '"Did you know..." hooks are surging',
    description:
      'Question-based hooks saw a 47% increase in retention rate compared to statement openers.',
  },
  {
    id: 'ni3',
    icon: '\u{1F3B5}',
    category: 'Audio Trend',
    title: 'Lo-fi beats dominate top reels',
    description:
      'Chill lo-fi background tracks appear in 68% of top-performing e-commerce reels this week.',
  },
];
