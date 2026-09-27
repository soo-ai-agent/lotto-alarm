import { CelebrationLevel, GameLabel, PickMode, Rank } from '../enums/lotto';
import type { Draw, Game, GameVerdict, Ticket, TicketVerdict } from '../types/lotto';

export const GAME_LABELS: readonly GameLabel[] = [
  GameLabel.A,
  GameLabel.B,
  GameLabel.C,
  GameLabel.D,
  GameLabel.E,
];
export const MAX_GAMES = 5;
export const NUMBERS_PER_GAME = 6;
export const PRICE_PER_GAME = 1000;
export const MIN_NUMBER = 1;
export const MAX_NUMBER = 45;

const FIXED_PRIZE: Record<Rank, number> = {
  [Rank.NONE]: 0,
  [Rank.FIRST]: 0,
  [Rank.SECOND]: 0,
  [Rank.THIRD]: 0,
  [Rank.FOURTH]: 50000,
  [Rank.FIFTH]: 5000,
};

export function judgeGame(numbers: number[], draw: Draw): GameVerdict {
  const matched = numbers.filter((number) => draw.numbers.includes(number));
  const hasBonus = numbers.includes(draw.bonus);
  const rank = toRank(matched.length, hasBonus);
  return {
    rank,
    matched: rank === Rank.SECOND ? [...matched, draw.bonus] : matched,
    fixedPrize: FIXED_PRIZE[rank],
  };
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
  let bestRank = Rank.NONE;
  let fixedTotal = 0;
  for (const game of ticket.games) {
    const verdict = judgeGame(game.numbers, draw);
    if (verdict.rank !== Rank.NONE && (bestRank === Rank.NONE || verdict.rank < bestRank)) {
      bestRank = verdict.rank;
    }
    fixedTotal += verdict.fixedPrize;
  }
  return { bestRank, fixedTotal };
}

/** 한 회차에 용지가 여러 장일 때 — 최고 등수와 확정 당첨금 합 */
export function judgeTickets(tickets: Ticket[], draw: Draw): TicketVerdict {
  let bestRank = Rank.NONE;
  let fixedTotal = 0;
  for (const ticket of tickets) {
    const verdict = judgeTicket(ticket, draw);
    if (verdict.bestRank !== Rank.NONE && (bestRank === Rank.NONE || verdict.bestRank < bestRank)) {
      bestRank = verdict.bestRank;
    }
    fixedTotal += verdict.fixedTotal;
  }
  return { bestRank, fixedTotal };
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
  const unique = new Set(game.numbers);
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
