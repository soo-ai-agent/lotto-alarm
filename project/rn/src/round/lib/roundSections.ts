import { formatDrawDate, formatMonthKey } from '../../common/lib/round';
import { countGames, formatWon, isHighlightRank, judgeTickets, toDrawState } from '../../common/lib/lottoRules';
import { fillMessage } from '../../common/lib/fillMessage';
import { listRounds } from '../../common/lib/roundList';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { DrawResultMessages } from '../../draw/enums/messages';
import { RoundSelectMessages } from '../enums/messages';
import { LottoMessages } from '../../common/enums/messages';
import type { DrawByRound, DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

export interface RoundRowView {
  round: number;
  roundLabel: string;
  meta: string;
  /** 용지를 등록하지 않은 회차는 빈 문자열 */
  summary: string;
  isHighlighted: boolean;
  hasPrize: boolean;
  hasTicket: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

export interface RoundSection {
  title: string;
  data: RoundRowView[];
}

export interface SavedRecords {
  tickets: Ticket[];
  draws: DrawByRound;
}

export interface RoundChoice {
  selectedRound: number;
  select: (round: number) => void;
}

export function toSections(
  records: SavedRecords,
  latest: number,
  roundCount: number,
  choice: RoundChoice,
): RoundSection[] {
  const ticketsByRound: Map<number, Ticket[]> = groupByRound(records.tickets);
  const sections: RoundSection[] = [];
  let currentSection: RoundSection = { title: '', data: [] };
  for (const round of listRounds(latest, [...ticketsByRound.keys()], roundCount)) {
    const title: string = formatMonthKey(round);
    const drawState: DrawState = toDrawState(records.draws, round, false);
    const row: RoundRowView = toRow(round, ticketsByRound.get(round) ?? [], drawState, choice);
    if (title !== currentSection.title) {
      currentSection = { title, data: [] };
      sections.push(currentSection);
    }
    currentSection.data.push(row);
  }
  return sections;
}

export function onlyWithTicket(sections: RoundSection[]): RoundSection[] {
  const filtered: RoundSection[] = [];
  for (const section of sections) {
    const rows: RoundRowView[] = [];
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

export function countWithTicket(sections: RoundSection[]): number {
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

function toRow(round: number, tickets: Ticket[], drawState: DrawState, choice: RoundChoice): RoundRowView {
  const drawDate: string = formatDrawDate(round);
  let meta: string = drawDate;
  let summary: RowSummary = { text: '', isHighlighted: false, hasPrize: false };
  if (tickets.length > 0) {
    const ticketCount: number = tickets.length;
    const gameCount: number = countGames(tickets);
    meta = fillMessage(RoundSelectMessages.ROW_META, { drawDate, gameCount });
    if (ticketCount > 1) {
      meta = fillMessage(RoundSelectMessages.ROW_META_WITH_TICKET_COUNT, { drawDate, ticketCount, gameCount });
    }
    summary = toSummary(tickets, drawState);
  }
  return {
    round,
    roundLabel: fillMessage(LottoMessages.ROUND, { round }),
    meta,
    summary: summary.text,
    isHighlighted: summary.isHighlighted,
    hasPrize: summary.hasPrize,
    hasTicket: tickets.length > 0,
    isSelected: round === choice.selectedRound,
    onSelect: () => choice.select(round),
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
  if (verdict.prizeTotal > 0) {
    return { text: formatWon(verdict.prizeTotal), isHighlighted: false, hasPrize: true };
  }
  const text: string = fillMessage(LottoMessages.RANK_WON, { rank: verdict.bestRank });
  return { text, isHighlighted: false, hasPrize: true };
}
