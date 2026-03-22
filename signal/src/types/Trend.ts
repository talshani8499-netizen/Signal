import type { NicheType } from './User';

export type TrendStatus = 'rising' | 'hot' | 'new' | 'fading';

export type TrendFreshness = 'current' | 'active' | 'new-today';

export interface TrendReel {
  readonly id: string;
  readonly thumbnailUrl: string;
  readonly viewCount: number;
  readonly likeRate: number;
}

export interface TrendCard {
  readonly id: string;
  readonly status: TrendStatus;
  readonly freshness: TrendFreshness;
  readonly title: string;
  readonly niche: NicheType;
  readonly dataInsight: string;
  readonly exampleReels: readonly TrendReel[];
  readonly ctaLabel: string;
}

export interface TrendDetailExample {
  readonly reel: TrendReel;
  readonly description: string;
  readonly duration: string;
}

export interface TrendDetail extends TrendCard {
  readonly whyItWorks: string;
  readonly dataPoints: readonly string[];
  readonly topExamples: readonly TrendDetailExample[];
  readonly howToUse: readonly string[];
}
