import { formatDrawDate, formatMonthKey } from '../../common/lib/round';
import { countGames, formatWon, isHighlightRank, judgeTickets, toDrawState } from '../../common/lib/lottoRules';
import { fillMessage } from '../../common/lib/fillMessage';
import { listHistoryRounds } from './roundList';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { DrawResultMessages } from '../../draw/enums/messages';
import { HistoryMessages } from '../enums/messages';
import { LottoMessages } from '../../common/enums/messages';
import type { DrawByRound, DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

export interface HistoryRow {
  round: number;
  roundLabel: string;
  meta: string;
  /** 용지를 등록하지 않은 회차는 빈 문자열 */
  summary: string;
  isHighlighted: boolean;
  hasPrize: boolean;
  hasTicket: boolean;
  onOpen: () => void;
}

export interface HistorySection {
  title: string;
  data: HistoryRow[];
}

export interface SavedRecords {
  tickets: Ticket[];
  draws: DrawByRound;
}

export function toSections(
  records: SavedRecords,
  latest: number,
  roundCount: number,
  open: (round: number) => void,
): HistorySection[] {
  const ticketsByRound: Map<number, Ticket[]> = groupByRound(records.tickets);
  const sections: HistorySection[] = [];
  let currentSection: HistorySection = { title: '', data: [] };
  for (const round of listHistoryRounds(latest, [...ticketsByRound.keys()], roundCount)) {
    const title: string = formatMonthKey(round);
    const drawState: DrawState = toDrawState(records.draws, round, false);
    const row: HistoryRow = toRow(round, ticketsByRound.get(round) ?? [], drawState, open);
    if (title !== currentSection.title) {
      currentSection = { title, data: [] };
      sections.push(currentSection);
    }
    currentSection.data.push(row);
  }
  return sections;
}

export function onlyWithTicket(sections: HistorySection[]): HistorySection[] {
  const filtered: HistorySection[] = [];
  for (const section of sections) {
    const rows: HistoryRow[] = [];
    for (const row of section.data) {
      if (row.hasTicket) {
        rows.push(row);
      }
    }
    if (rows.length > 0) {
      filtered.push({ title: section.title, data: rows });
    }
  }
  return filtered;
}

export function countWithTicket(sections: HistorySection[]): number {
  let count: number = 0;
  for (const section of sections) {
    for (const row of section.data) {
      if (row.hasTicket) {
        count += 1;
      }
    }
  }
  return count;
}

function groupByRound(tickets: Ticket[]): Map<number, Ticket[]> {
  const groups: Map<number, Ticket[]> = new Map();
  for (const ticket of tickets) {
    const group: Ticket[] | undefined = groups.get(ticket.round);
    if (group === undefined) {
      groups.set(ticket.round, [ticket]);
    } else {
      group.push(ticket);
    }
  }
  return groups;
}

function toRow(round: number, tickets: Ticket[], drawState: DrawState, open: (round: number) => void): HistoryRow {
  if (tickets.length === 0) {
    return {
      round,
      roundLabel: fillMessage(LottoMessages.ROUND, { round }),
      meta: formatDrawDate(round),
      summary: '',
      isHighlighted: false,
      hasPrize: false,
      hasTicket: false,
      onOpen: () => open(round),
    };
  }
  const drawDate: string = formatDrawDate(round);
  const ticketCount: number = tickets.length;
  const gameCount: number = countGames(tickets);
  let meta: string = fillMessage(HistoryMessages.ROW_META, { drawDate, gameCount });
  if (ticketCount > 1) {
    meta = fillMessage(HistoryMessages.ROW_META_WITH_TICKET_COUNT, { drawDate, ticketCount, gameCount });
  }
  const summary: RowSummary = toSummary(tickets, drawState);
  return {
    round,
    roundLabel: fillMessage(LottoMessages.ROUND, { round }),
    meta,
    summary: summary.text,
    isHighlighted: summary.isHighlighted,
    hasPrize: summary.hasPrize,
    hasTicket: true,
    onOpen: () => open(round),
  };
}

interface RowSummary {
  text: string;
  isHighlighted: boolean;
  hasPrize: boolean;
}

function toSummary(tickets: Ticket[], drawState: DrawState): RowSummary {
  if (drawState.status !== DrawStatus.DRAWN) {
    return { text: DrawResultMessages.WAITING_DRAW, isHighlighted: false, hasPrize: false };
  }
  const verdict: TicketVerdict = judgeTickets(tickets, drawState.draw);
  if (verdict.bestRank === Rank.NONE) {
    return { text: DrawResultMessages.NO_MATCH, isHighlighted: false, hasPrize: false };
  }
  if (isHighlightRank(verdict.bestRank)) {
    const text: string = fillMessage(LottoMessages.RANK_WON, { rank: verdict.bestRank });
    return { text, isHighlighted: true, hasPrize: true };
  }
  if (verdict.fixedTotal > 0) {
    return { text: formatWon(verdict.fixedTotal), isHighlighted: false, hasPrize: true };
  }
  const text: string = fillMessage(LottoMessages.RANK_WON, { rank: verdict.bestRank });
  return { text, isHighlighted: false, hasPrize: true };
}
