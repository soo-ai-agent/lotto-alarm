import type { GameLabel, PickMode, Rank, TicketSource } from '../enums/lotto';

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

export type DrawByRound = Record<number, Draw>;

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
