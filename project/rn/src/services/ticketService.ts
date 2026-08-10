import { readTickets, writeTickets } from '../api/ticketStorage';
import { MAX_GAMES, hasSameGames, isCompleteGame } from '../lib/lottoRules';
import { parseTicketQr } from '../lib/ticketQr';
import { RegisterTicketResult } from '../enums/results';
import { TicketSource } from '../enums/lotto';
import type { Game, Ticket } from '../types/lotto';

export function loadTickets(): Promise<Ticket[]> {
  return readTickets();
}

export interface RegisterOutcome {
  result: RegisterTicketResult;
  /** OK 면 저장된 목록, 중복이면 기존 티켓 id */
  tickets: Ticket[] | null;
  duplicatedTicketId: string | null;
}

export async function registerFromQr(raw: string, tickets: Ticket[]): Promise<RegisterOutcome> {
  const parsed = parseTicketQr(raw);
  if (parsed === null) {
    return { result: RegisterTicketResult.INVALID_QR, tickets: null, duplicatedTicketId: null };
  }
  return register(parsed.round, parsed.games, TicketSource.QR, tickets);
}

export async function registerManual(
  round: number,
  games: Game[],
  tickets: Ticket[],
): Promise<RegisterOutcome> {
  if (games.length > MAX_GAMES) {
    return { result: RegisterTicketResult.TOO_MANY_GAMES, tickets: null, duplicatedTicketId: null };
  }
  if (!games.every(isCompleteGame)) {
    return { result: RegisterTicketResult.INCOMPLETE_GAME, tickets: null, duplicatedTicketId: null };
  }
  return register(round, games, TicketSource.MANUAL, tickets);
}

async function register(
  round: number,
  games: Game[],
  source: TicketSource,
  tickets: Ticket[],
): Promise<RegisterOutcome> {
  const duplicated = tickets.find(
    (ticket) => ticket.round === round && hasSameGames(ticket.games, games),
  );
  if (duplicated !== undefined) {
    return {
      result: RegisterTicketResult.DUPLICATED,
      tickets: null,
      duplicatedTicketId: duplicated.id,
    };
  }

  const saved: Ticket[] = [
    ...tickets,
    { id: `${round}-${Date.now()}`, round, games, source, registeredAt: new Date().toISOString() },
  ];
  await writeTickets(saved);
  return { result: RegisterTicketResult.OK, tickets: saved, duplicatedTicketId: null };
}

export async function removeTicket(id: string, tickets: Ticket[]): Promise<Ticket[]> {
  const remaining = tickets.filter((ticket) => ticket.id !== id);
  await writeTickets(remaining);
  return remaining;
}
