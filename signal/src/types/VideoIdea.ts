export type IdeaStatus = 'new' | 'draft' | 'approved' | 'create' | 'rejected';

export interface VideoIdea {
  readonly id: string;
  readonly title: string;
  readonly concept: string;
  readonly hook: string;
  readonly script: string;
  readonly suggestedAudio: string;
  readonly visualLayout: string;
  readonly positioning: string;
  readonly targetLength: string;
  readonly nicheTags: readonly string[];
  readonly status: IdeaStatus;
  readonly sourceTrend: string | null;
  readonly createdAt: string;
}

export interface IdeaPreferences {
  readonly preferredFormats: readonly string[];
  readonly avoidedFormats: readonly string[];
  readonly preferredAudio: readonly string[];
  readonly preferredLength: string;
  readonly hookStyle: string;
  readonly scriptStyle: string;
  readonly approvalRate: number;
  readonly totalIdeas: number;
  readonly totalApproved: number;
  readonly totalRejected: number;
}
