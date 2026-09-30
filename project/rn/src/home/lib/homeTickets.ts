import type { Ticket } from '../../common/types/lotto';

/** 홈에 펼쳐 두는 게임 수. 넘치면 '구매 용지 전체 보기' 로 넘긴다 */
export const HOME_GAME_LIMIT = 3;

export function countGames(tickets: Ticket[]): number {
  let total = 0;
  for (const ticket of tickets) {
    total += ticket.games.length;
  }
  return total;
}

/** 앞에서부터 HOME_GAME_LIMIT 게임까지만 남긴다. 용지 경계는 유지한다 */
export function toHomeTickets(tickets: Ticket[]): Ticket[] {
  const trimmed: Ticket[] = [];
  let remaining = HOME_GAME_LIMIT;
  for (const ticket of tickets) {
    if (remaining <= 0) {
      break;
    }
    if (ticket.games.length <= remaining) {
      trimmed.push(ticket);
      remaining -= ticket.games.length;
      continue;
    }
    trimmed.push({ ...ticket, games: ticket.games.slice(0, remaining) });
    remaining = 0;
  }
  return trimmed;
}
