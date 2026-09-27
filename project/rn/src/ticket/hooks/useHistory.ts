import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { loadTickets } from '../services/ticketService';
import { loadDraws } from '../../draw/services/drawService';
import { currentRound, formatDrawDate, formatMonthKey } from '../../common/lib/round';
import { formatWon, isHighlightRank, judgeTickets } from '../../common/lib/lottoRules';
import { Rank } from '../../common/enums/lotto';
import { DrawResultMessages } from '../../draw/enums/messages';
import { toListState, type ListState } from '../../common/lib/listState';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import type { Draw, Ticket } from '../../common/types/lotto';

export interface HistoryRow {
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
        setSections(
          toSections(tickets, draws, currentRound(), (round) =>
            navigation.navigate(Route.CURRENT_TICKETS, { round }),
          ),
        );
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
  open: (round: number) => void,
): HistorySection[] {
  const past = tickets
    .filter((ticket) => ticket.round !== current)
    .sort((left, right) => right.round - left.round);

  const sections: HistorySection[] = [];
  for (const roundTickets of groupByRound(past)) {
    const round = roundTickets[0].round;
    const title = formatMonthKey(round);
    const row = toRow(roundTickets, draws[round] ?? null, open);
    const last = sections[sections.length - 1];
    if (last !== undefined && last.title === title) last.rows.push(row);
    else sections.push({ title, rows: [row] });
  }
  return sections;
}

/** 정렬된 목록을 같은 회차끼리 묶는다 */
function groupByRound(sorted: Ticket[]): Ticket[][] {
  const groups: Ticket[][] = [];
  for (const ticket of sorted) {
    const last = groups[groups.length - 1];
    if (last !== undefined && last[0].round === ticket.round) last.push(ticket);
    else groups.push([ticket]);
  }
  return groups;
}

function toRow(tickets: Ticket[], draw: Draw | null, open: (round: number) => void): HistoryRow {
  const round = tickets[0].round;
  const summary = toSummary(tickets, draw);
  let gameCount = 0;
  for (const ticket of tickets) {
    gameCount += ticket.games.length;
  }
  const ticketCount = tickets.length > 1 ? ` · ${tickets.length}장` : '';
  return {
    round,
    meta: `${formatDrawDate(round)}${ticketCount} · ${gameCount}게임`,
    summary: summary.text,
    isHighlighted: summary.isHighlighted,
    hasPrize: summary.hasPrize,
    onOpen: () => open(round),
  };
}

function toSummary(
  tickets: Ticket[],
  draw: Draw | null,
): { text: string; isHighlighted: boolean; hasPrize: boolean } {
  if (draw === null) {
    return { text: DrawResultMessages.WAITING_DRAW, isHighlighted: false, hasPrize: false };
  }
  const verdict = judgeTickets(tickets, draw);
  if (verdict.bestRank === Rank.NONE) {
    return { text: DrawResultMessages.NO_MATCH, isHighlighted: false, hasPrize: false };
  }
  if (isHighlightRank(verdict.bestRank)) {
    return { text: `${verdict.bestRank}등 당첨`, isHighlighted: true, hasPrize: true };
  }
  const text = verdict.fixedTotal > 0 ? formatWon(verdict.fixedTotal) : `${verdict.bestRank}등 당첨`;
  return { text, isHighlighted: false, hasPrize: true };
}
