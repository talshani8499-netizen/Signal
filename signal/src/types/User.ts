export type NicheType =
  | 'ecommerce'
  | 'fitness'
  | 'beauty'
  | 'food'
  | 'real-estate';

export type PlanType = 'free' | 'pro' | 'founding';

export interface User {
  readonly id: string;
  readonly email: string;
  readonly displayName: string;
  readonly niche: NicheType;
  readonly plan: PlanType;
  readonly freeAnalysesRemaining: number;
  readonly createdAt: string;
}
