import type { Ticket } from '../../common/types/lotto';

export const HOME_GAME_LIMIT: number = 3;

export function toHomeTickets(tickets: Ticket[]): Ticket[] {
  const trimmed: Ticket[] = [];
  let remaining: number = HOME_GAME_LIMIT;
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
