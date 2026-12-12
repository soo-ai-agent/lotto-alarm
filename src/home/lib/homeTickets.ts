import { judgeTicket } from '../../common/lib/lottoRules';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import type { DrawState, Ticket } from '../../common/types/lotto';

/** 낙첨 용지는 당첨 용지 뒤에 선다 */
const NO_PRIZE_ORDER: number = Rank.FIFTH + 1;

/**
 * 홈에 용지를 놓는 순서 — 추첨 뒤에는 당첨 용지를 등수 높은 순으로 앞에 둔다.
 * tickets 는 최근 등록한 순서로 온다(ticketStorage) — 추첨 전이거나 등수가 같으면 그 순서를 지킨다
 */
export function sortForHome(tickets: Ticket[], drawState: DrawState): Ticket[] {
  if (drawState.status !== DrawStatus.DRAWN) {
    return tickets;
  }
  const { draw } = drawState;
  const toOrder = (ticket: Ticket): number => {
    const rank: Rank = judgeTicket(ticket, draw).bestRank;
    if (rank === Rank.NONE) {
      return NO_PRIZE_ORDER;
    }
    return rank;
  };
  return [...tickets].sort((left, right) => toOrder(left) - toOrder(right));
}

export function countWonTickets(tickets: Ticket[], drawState: DrawState): number {
  if (drawState.status !== DrawStatus.DRAWN) {
    return 0;
  }
  let count: number = 0;
  for (const ticket of tickets) {
    if (judgeTicket(ticket, drawState.draw).bestRank !== Rank.NONE) {
      count += 1;
    }
  }
  return count;
}
