import { CelebrationLevel, DrawStatus, GameLabel, PickMode, Rank } from '../enums/lotto';
import type { Draw, DrawByRound, DrawState, Game, GameVerdict, Ticket, TicketVerdict } from '../types/lotto';

export const GAME_LABELS: readonly GameLabel[] = Object.values(GameLabel);
export const MAX_GAMES = 5;
export const NUMBERS_PER_GAME = 6;
export const PRICE_PER_GAME = 1000;
export const MIN_NUMBER = 1;
export const MAX_NUMBER = 45;

/** 1~3등은 회차마다 당첨금이 달라 0 이다 */
const FIXED_PRIZE: Record<Rank, number> = {
  [Rank.NONE]: 0,
  [Rank.FIRST]: 0,
  [Rank.SECOND]: 0,
  [Rank.THIRD]: 0,
  [Rank.FOURTH]: 50000,
  [Rank.FIFTH]: 5000,
};

export function judgeGame(numbers: number[], draw: Draw): GameVerdict {
  const matched: number[] = numbers.filter((number) => draw.numbers.includes(number));
  const hasBonus: boolean = numbers.includes(draw.bonus);
  const rank: Rank = toRank(matched.length, hasBonus);
  let matchedNumbers: number[] = matched;
  if (rank === Rank.SECOND) {
    matchedNumbers = [...matched, draw.bonus];
  }
  return { rank, matched: matchedNumbers, fixedPrize: FIXED_PRIZE[rank] };
}

function toRank(matchedCount: number, hasBonus: boolean): Rank {
  if (matchedCount === 6) {
    return Rank.FIRST;
  }
  if (matchedCount === 5 && hasBonus) {
    return Rank.SECOND;
  }
  if (matchedCount === 5) {
    return Rank.THIRD;
  }
  if (matchedCount === 4) {
    return Rank.FOURTH;
  }
  if (matchedCount === 3) {
    return Rank.FIFTH;
  }
  return Rank.NONE;
}

export function judgeTicket(ticket: Ticket, draw: Draw): TicketVerdict {
  let bestRank: Rank = Rank.NONE;
  let fixedTotal: number = 0;
  for (const game of ticket.games) {
    const verdict: GameVerdict = judgeGame(game.numbers, draw);
    if (isBetterRank(verdict.rank, bestRank)) {
      bestRank = verdict.rank;
    }
    fixedTotal += verdict.fixedPrize;
  }
  return { bestRank, fixedTotal };
}

export function judgeTickets(tickets: Ticket[], draw: Draw): TicketVerdict {
  let bestRank: Rank = Rank.NONE;
  let fixedTotal: number = 0;
  for (const ticket of tickets) {
    const verdict: TicketVerdict = judgeTicket(ticket, draw);
    if (isBetterRank(verdict.bestRank, bestRank)) {
      bestRank = verdict.bestRank;
    }
    fixedTotal += verdict.fixedTotal;
  }
  return { bestRank, fixedTotal };
}

function isBetterRank(candidate: Rank, current: Rank): boolean {
  if (candidate === Rank.NONE) {
    return false;
  }
  return current === Rank.NONE || candidate < current;
}

export function countGames(tickets: Ticket[]): number {
  let total: number = 0;
  for (const ticket of tickets) {
    total += ticket.games.length;
  }
  return total;
}

export function fixedPrizeOf(rank: Rank): number {
  return FIXED_PRIZE[rank];
}

export function isHighlightRank(rank: Rank): boolean {
  return rank === Rank.FIRST || rank === Rank.SECOND;
}

export function toCelebrationLevel(rank: Rank): CelebrationLevel {
  if (rank === Rank.FIRST) {
    return CelebrationLevel.GRAND;
  }
  if (rank === Rank.SECOND) {
    return CelebrationLevel.BIG;
  }
  if (rank === Rank.THIRD) {
    return CelebrationLevel.QUIET;
  }
  return CelebrationLevel.PLAIN;
}

export function formatWon(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}

export function isCompleteGame(game: Game): boolean {
  const unique: Set<number> = new Set(game.numbers);
  if (unique.size !== NUMBERS_PER_GAME) {
    return false;
  }
  return game.numbers.every(
    (number) => Number.isInteger(number) && number >= MIN_NUMBER && number <= MAX_NUMBER,
  );
}

export function hasSameGames(left: Game[], right: Game[]): boolean {
  if (left.length !== right.length) {
    return false;
  }
  return toGameKey(left) === toGameKey(right);
}

function toGameKey(games: Game[]): string {
  return games.map((game) => [...game.numbers].sort((a, b) => a - b).join(',')).join('|');
}

/** 용지 QR 의 게임 구분문자. 실물 확인이 안 된 문자가 올 수 있어 모르는 문자는 자동으로 본다 (docs/TICKET_QR.md) */
export function toPickMode(code: string): PickMode {
  if (code === 'm') {
    return PickMode.MANUAL;
  }
  if (code === 's') {
    return PickMode.SEMI_AUTO;
  }
  return PickMode.AUTO;
}

export function toDrawState(draws: DrawByRound, round: number, isChecking: boolean): DrawState {
  if (isChecking) {
    return { status: DrawStatus.CHECKING };
  }
  const draw: Draw | undefined = draws[round];
  if (draw === undefined) {
    return { status: DrawStatus.WAITING };
  }
  return { status: DrawStatus.DRAWN, draw };
}
