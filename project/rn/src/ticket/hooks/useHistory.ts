import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { loadTickets } from '../services/ticketService';
import { loadDraws } from '../../draw/services/drawService';
import { currentRound, formatDrawDate, formatMonthKey } from '../../common/lib/round';
import { formatWon, isHighlightRank, judgeTicket } from '../../common/lib/lottoRules';
import { Rank } from '../../common/enums/lotto';
import { DrawResultMessages } from '../../draw/enums/messages';
import { toListState, type ListState } from '../../common/lib/listState';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import type { Draw, Ticket } from '../../common/types/lotto';

export interface HistoryRow {
  id: string;
  round: number;
  meta: string;
  summary: string;
  isHighlighted: boolean;
  hasPrize: boolean;
  onOpen: () => void;
}

export interface HistorySection {
  title: string;
  rows: HistoryRow[];
}

export interface HistoryView {
  state: ListState<HistorySection>;
  onBack: () => void;
}

export function useHistory(): HistoryView {
  const navigation = useNavigation<StackNavigation>();
  const [sections, setSections] = useState<HistorySection[]>([]);

  useEffect(() => {
    let isActive = true;
    void (async () => {
      const [tickets, draws] = await Promise.all([loadTickets(), loadDraws()]);
      if (isActive) {
        setSections(toSections(tickets, draws, currentRound(), (id) => navigation.navigate(Route.TICKET, { id })));
      }
    })();
    return () => {
      isActive = false;
    };
  }, [navigation]);

  return { state: toListState(sections), onBack: () => navigation.goBack() };
}

function toSections(
  tickets: Ticket[],
  draws: Record<number, Draw>,
  current: number,
  open: (id: string) => void,
): HistorySection[] {
  const past = tickets
    .filter((ticket) => ticket.round !== current)
    .sort((left, right) => right.round - left.round);

  const sections: HistorySection[] = [];
  for (const ticket of past) {
    const title = formatMonthKey(ticket.round);
    const row = toRow(ticket, draws[ticket.round] ?? null, open);
    const last = sections[sections.length - 1];
    if (last !== undefined && last.title === title) last.rows.push(row);
    else sections.push({ title, rows: [row] });
  }
  return sections;
}

function toRow(ticket: Ticket, draw: Draw | null, open: (id: string) => void): HistoryRow {
  const summary = toSummary(ticket, draw);
  return {
    id: ticket.id,
    round: ticket.round,
    meta: `${formatDrawDate(ticket.round)} · ${ticket.games.length}게임`,
    summary: summary.text,
    isHighlighted: summary.isHighlighted,
    hasPrize: summary.hasPrize,
    onOpen: () => open(ticket.id),
  };
}

function toSummary(
  ticket: Ticket,
  draw: Draw | null,
): { text: string; isHighlighted: boolean; hasPrize: boolean } {
  if (draw === null) {
    return { text: DrawResultMessages.WAITING_DRAW, isHighlighted: false, hasPrize: false };
  }
  const verdict = judgeTicket(ticket, draw);
  if (verdict.bestRank === Rank.NONE) {
    return { text: DrawResultMessages.NO_MATCH, isHighlighted: false, hasPrize: false };
  }
  if (isHighlightRank(verdict.bestRank)) {
    return { text: `${verdict.bestRank}등 당첨`, isHighlighted: true, hasPrize: true };
  }
  const text = verdict.fixedTotal > 0 ? formatWon(verdict.fixedTotal) : `${verdict.bestRank}등 당첨`;
  return { text, isHighlighted: false, hasPrize: true };
}

