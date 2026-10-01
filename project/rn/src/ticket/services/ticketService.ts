import { deleteTicket, insertTicket, readTickets } from '../api/ticketStorage';
import { MAX_GAMES, hasSameGames, isCompleteGame } from '../../common/lib/lottoRules';
import { isSellableRound } from '../../common/lib/round';
import { parseTicketQr, type ParsedTicket } from '../lib/ticketQr';
import { RegisterTicketResult } from '../../common/enums/results';
import { TicketSource } from '../../common/enums/lotto';
import type { Game, Ticket } from '../../common/types/lotto';

export function loadTickets(): Promise<Ticket[]> {
  return readTickets();
}

export interface RegisterOutcome {
  result: RegisterTicketResult;
  /** OK 면 저장된 목록, 중복이면 기존 용지 id */
  tickets: Ticket[] | null;
}

export interface InspectOutcome {
  result: RegisterTicketResult;
  /** OK 일 때만 있다 — 사용자가 확인한 뒤 저장한다 */
  parsed: ParsedTicket | null;
  /** DUPLICATED 일 때만 있다 */
  duplicatedTicket: Ticket | null;
}

/** 같은 회차에 번호까지 같은 용지 — 없으면 null */
function findDuplicated(round: number, games: Game[], tickets: Ticket[]): Ticket | null {
  for (const ticket of tickets) {
    if (ticket.round === round && hasSameGames(ticket.games, games)) {
      return ticket;
    }
  }
  return null;
}

export function inspectQr(raw: string, tickets: Ticket[]): InspectOutcome {
  const parsed = parseTicketQr(raw);
  if (parsed === null) {
    return { result: RegisterTicketResult.INVALID_QR, parsed: null, duplicatedTicket: null };
  }
  if (!isSellableRound(parsed.round)) {
    return { result: RegisterTicketResult.FUTURE_ROUND, parsed: null, duplicatedTicket: null };
  }

  const duplicated = findDuplicated(parsed.round, parsed.games, tickets);
  if (duplicated !== null) {
    return { result: RegisterTicketResult.DUPLICATED, parsed: null, duplicatedTicket: duplicated };
  }
  return { result: RegisterTicketResult.OK, parsed, duplicatedTicket: null };
}

export function registerScanned(parsed: ParsedTicket, tickets: Ticket[]): Promise<RegisterOutcome> {
  return register(parsed.round, parsed.games, TicketSource.QR, tickets);
}

export async function registerManual(
  round: number,
  games: Game[],
  tickets: Ticket[],
): Promise<RegisterOutcome> {
  if (games.length > MAX_GAMES) {
    return { result: RegisterTicketResult.TOO_MANY_GAMES, tickets: null };
  }
  if (!games.every(isCompleteGame)) {
    return { result: RegisterTicketResult.INCOMPLETE_GAME, tickets: null };
  }
  return register(round, games, TicketSource.MANUAL, tickets);
}

async function register(
  round: number,
  games: Game[],
  source: TicketSource,
  tickets: Ticket[],
): Promise<RegisterOutcome> {
  const duplicated = findDuplicated(round, games, tickets);
  if (duplicated !== null) {
    return {
      result: RegisterTicketResult.DUPLICATED,
      tickets: null,
    };
  }

  const registered: Ticket = {
    id: `${round}-${Date.now()}`,
    round,
    games,
    source,
    registeredAt: new Date().toISOString(),
  };
  await insertTicket(registered);
  return { result: RegisterTicketResult.OK, tickets: [...tickets, registered] };
}

export async function removeTicket(id: string, tickets: Ticket[]): Promise<Ticket[]> {
  await deleteTicket(id);
  return tickets.filter((ticket) => ticket.id !== id);
}
