import type { NicheType } from './User';

export type VerdictType = 'winner' | 'solid' | 'needs-work' | 'flop';

export type InsightTag = 'strength' | 'improve' | 'risk' | 'pattern';

export interface Insight {
  readonly tag: InsightTag;
  readonly headline: string;
  readonly dataPoint: string;
  readonly recommendation: string;
}

export interface Neighbor {
  readonly id: string;
  readonly title: string;
  readonly thumbnailUrl: string;
  readonly creatorHandle: string;
  readonly likeRate: number;
  readonly viewCount: number;
  readonly similarityScore: number;
}

export interface NeighborGroup {
  readonly winners: readonly Neighbor[];
  readonly underperformers: readonly Neighbor[];
}

export interface AnalysisResult {
  readonly id: string;
  readonly reelUrl: string;
  readonly reelTitle: string;
  readonly reelThumbnail: string;
  readonly creatorHandle: string;
  readonly niche: NicheType;
  readonly percentileRank: number;
  readonly winnerSimilarity: number;
  readonly underperformerSimilarity: number;
  readonly predictedLikeRate: number;
  readonly nicheAvgLikeRate: number;
  readonly totalReelsInNiche: number;
  readonly verdict: VerdictType;
  readonly neighbors: NeighborGroup;
  readonly insights: readonly Insight[];
  readonly analyzedAt: string;
}
