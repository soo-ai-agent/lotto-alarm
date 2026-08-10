import type { GameLabel, PickMode, TicketSource } from '../enums/lotto';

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

/** 추첨 결과 */
export interface Draw {
  round: number;
  numbers: number[];
  bonus: number;
  drawDate: string;
}

/** 회차별 추첨 결과. 아직 조회하지 않은 회차는 키가 없다 */
export type DrawByRound = Record<number, Draw>;

export interface GameVerdict {
  rank: Rank;
  matched: number[];
  /** 4·5등 고정 당첨금. 1~3등은 회차마다 달라 0 */
  fixedPrize: number;
}

export interface TicketVerdict {
  bestRank: Rank;
  fixedTotal: number;
}

/** 판정 직후 한 번 띄우는 축하 연출. 등수에 따라 강도가 다르다 */
export interface Celebration {
  round: number;
  rank: Rank;
  /** 4·5등 고정 당첨금 합계. 1~3등은 0 */
  fixedTotal: number;
}

import type { Rank } from '../enums/lotto';
