import type { DrawStatus, GameLabel, PickMode, Rank, TicketSource } from '../enums/lotto';

export interface Game {
  label: GameLabel;
  mode: PickMode;
  numbers: number[];
}

export interface Ticket {
  id: string;
  round: number;
  games: Game[];
  registeredAt: string;
  source: TicketSource;
}

export interface Draw {
  round: number;
  numbers: number[];
  bonus: number;
  drawDate: string;
}

export type DrawByRound = Partial<Record<number, Draw>>;

export type DrawState =
  | { status: DrawStatus.WAITING }
  | { status: DrawStatus.CHECKING }
  | { status: DrawStatus.DRAWN; draw: Draw };

export interface GameVerdict {
  rank: Rank;
  matched: number[];
  fixedPrize: number;
}

export interface TicketVerdict {
  bestRank: Rank;
  fixedTotal: number;
}

export interface Celebration {
  round: number;
  rank: Rank;
  fixedTotal: number;
}

export type CelebrationState = { isShown: false } | { isShown: true; celebration: Celebration };
