export type BadgeVariant = 'winner' | 'loser';

export interface TilePosition {
  readonly x: number;
  readonly y: number;
  readonly rotation: number;
  readonly scale: number;
}
