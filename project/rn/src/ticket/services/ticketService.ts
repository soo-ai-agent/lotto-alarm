import { deleteTicket, insertTicket, readTickets } from '../storage/ticketStorage';
import { MAX_GAMES, hasSameGames, isCompleteGame } from '../../common/lib/lottoRules';
import { isSellableRound } from '../../common/lib/round';
import { parseTicketQr, type ParsedTicket } from '../lib/ticketQr';
import { RegisterTicketResult } from '../../common/enums/results';
import { TicketSource } from '../../common/enums/lotto';
import type { Game, Ticket } from '../../common/types/lotto';

export function loadTickets(): Promise<Ticket[]> {
  return readTickets();
}

export type InspectOutcome =
  | { result: RegisterTicketResult.OK; parsed: ParsedTicket }
  | { result: RegisterTicketResult.DUPLICATED; duplicatedTicket: Ticket }
  | { result: RegisterTicketResult.INVALID_QR | RegisterTicketResult.FUTURE_ROUND };

export function inspectQr(raw: string, tickets: Ticket[]): InspectOutcome {
  const parsed: ParsedTicket | null = parseTicketQr(raw);
  if (parsed === null) {
    return { result: RegisterTicketResult.INVALID_QR };
  }
  if (!isSellableRound(parsed.round)) {
    return { result: RegisterTicketResult.FUTURE_ROUND };
  }

  const duplicatedTicket: Ticket | null = findDuplicated(parsed.round, parsed.games, tickets);
  if (duplicatedTicket !== null) {
    return { result: RegisterTicketResult.DUPLICATED, duplicatedTicket };
  }
  return { result: RegisterTicketResult.OK, parsed };
}

export function registerScanned(parsed: ParsedTicket, tickets: Ticket[]): Promise<RegisterTicketResult> {
  return register(parsed.round, parsed.games, TicketSource.QR, tickets);
}

export async function registerManual(
  round: number,
  games: Game[],
  tickets: Ticket[],
): Promise<RegisterTicketResult> {
  if (!isSellableRound(round)) {
    return RegisterTicketResult.FUTURE_ROUND;
  }
  if (games.length > MAX_GAMES) {
    return RegisterTicketResult.TOO_MANY_GAMES;
  }
  if (!games.every(isCompleteGame)) {
    return RegisterTicketResult.INCOMPLETE_GAME;
  }
  return register(round, games, TicketSource.MANUAL, tickets);
}

async function register(
  round: number,
  games: Game[],
  source: TicketSource,
  tickets: Ticket[],
): Promise<RegisterTicketResult> {
  if (findDuplicated(round, games, tickets) !== null) {
    return RegisterTicketResult.DUPLICATED;
  }

  const registered: Ticket = {
    id: `${round}-${Date.now()}`,
    round,
    games,
    source,
    registeredAt: new Date().toISOString(),
  };
  await insertTicket(registered);
  return RegisterTicketResult.OK;
}

export function removeTicket(id: string): Promise<void> {
  return deleteTicket(id);
}

function findDuplicated(round: number, games: Game[], tickets: Ticket[]): Ticket | null {
  for (const ticket of tickets) {
    if (ticket.round === round && hasSameGames(ticket.games, games)) {
      return ticket;
    }
  }
  return null;
}
