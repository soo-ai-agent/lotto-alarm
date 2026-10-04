import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { loadTickets } from '../services/ticketService';
import { useDraws } from '../../draw/hooks/useDraws';
import { currentRound, formatDrawDate, formatMonthKey } from '../../common/lib/round';
import { formatWon, isHighlightRank, judgeTickets } from '../../common/lib/lottoRules';
import { listHistoryRounds } from '../lib/roundList';
import { Rank } from '../../common/enums/lotto';
import { HistoryFilter } from '../enums/history';
import { ListStatus } from '../../common/enums/results';
import { DrawResultMessages } from '../../draw/enums/messages';
import { toListState, type ListState } from '../../common/lib/listState';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import type { Draw, Ticket } from '../../common/types/lotto';
import { fillMessage } from '../../common/lib/fillMessage';
import { HistoryMessages } from '../enums/messages';
import { LottoMessages } from '../../common/enums/messages';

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
  rows: HistoryRow[];
}

export interface HistoryView {
  state: ListState<HistorySection>;
  filter: HistoryFilter;
  /** 용지를 등록한 회차 수 — 0 이면 거를 것이 없어 칩을 숨긴다 */
  withTicketCount: number;
  onChangeFilter: (filter: HistoryFilter) => void;
  onBack: () => void;
}

export function useHistory(): HistoryView {
  const navigation = useNavigation<StackNavigation>();
  const [sections, setSections] = useState<HistorySection[]>([]);
  const [hasLoadFailed, setHasLoadFailed] = useState(false);
  const [filter, setFilter] = useState(HistoryFilter.ALL);
  const drawStore = useDraws();

  useEffect(() => {
    let isActive = true;
    void (async () => {
      try {
        const [tickets, draws] = await Promise.all([loadTickets(), drawStore.load()]);
        if (isActive) {
          setSections(
            toSections(tickets, draws, currentRound(), (round) =>
              navigation.navigate(Route.CURRENT_TICKETS, { round }),
            ),
          );
        }
      } catch {
        if (isActive) {
          setHasLoadFailed(true);
        }
      }
    })();
    return () => {
      isActive = false;
    };
  }, [navigation, drawStore]);

  const shown = filter === HistoryFilter.ALL ? sections : onlyWithTicket(sections);
  return {
    state: hasLoadFailed ? { status: ListStatus.ERROR, message: HistoryMessages.LOAD_FAILED } : toListState(shown),
    filter,
    withTicketCount: countWithTicket(sections),
    onChangeFilter: setFilter,
    onBack: () => navigation.goBack(),
  };
}

function onlyWithTicket(sections: HistorySection[]): HistorySection[] {
  const filtered: HistorySection[] = [];
  for (const section of sections) {
    const rows: HistoryRow[] = [];
    for (const row of section.rows) {
      if (row.hasTicket) {
        rows.push(row);
      }
    }
    if (rows.length > 0) {
      filtered.push({ title: section.title, rows });
    }
  }
  return filtered;
}

function countWithTicket(sections: HistorySection[]): number {
  let count = 0;
  for (const section of sections) {
    for (const row of section.rows) {
      if (row.hasTicket) {
        count += 1;
      }
    }
  }
  return count;
}

function toSections(
  tickets: Ticket[],
  draws: Record<number, Draw>,
  current: number,
  open: (round: number) => void,
): HistorySection[] {
  const ticketsByRound = groupByRound(tickets);
  const sections: HistorySection[] = [];
  // 이번 회차는 홈이 보여준다 — 그 앞 회차부터 싣는다
  for (const round of listHistoryRounds(current - 1, [...ticketsByRound.keys()])) {
    const title = formatMonthKey(round);
    const row = toRow(round, ticketsByRound.get(round) ?? [], draws[round] ?? null, open);
    const last = sections[sections.length - 1];
    if (last !== undefined && last.title === title) last.rows.push(row);
    else sections.push({ title, rows: [row] });
  }
  return sections;
}

function groupByRound(tickets: Ticket[]): Map<number, Ticket[]> {
  const groups = new Map<number, Ticket[]>();
  for (const ticket of tickets) {
    const group = groups.get(ticket.round);
    if (group === undefined) groups.set(ticket.round, [ticket]);
    else group.push(ticket);
  }
  return groups;
}

function toRow(round: number, tickets: Ticket[], draw: Draw | null, open: (round: number) => void): HistoryRow {
  if (tickets.length === 0) {
    const meta = formatDrawDate(round);
    return {
      round,
      roundLabel: fillMessage(LottoMessages.ROUND, { round }),
      meta,
      summary: '',
      isHighlighted: false,
      hasPrize: false,
      hasTicket: false,
      onOpen: () => open(round),
    };
  }
  const summary = toSummary(tickets, draw);
  let gameCount = 0;
  for (const ticket of tickets) {
    gameCount += ticket.games.length;
  }
  const drawDate = formatDrawDate(round);
  const ticketCount = tickets.length;
  const meta =
    ticketCount > 1
      ? fillMessage(HistoryMessages.ROW_META_WITH_TICKET_COUNT, {
        drawDate, ticketCount, gameCount,
      })
      : fillMessage(HistoryMessages.ROW_META, { drawDate, gameCount });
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
    const text = fillMessage(LottoMessages.RANK_WON, { rank: verdict.bestRank });
    return { text, isHighlighted: true, hasPrize: true };
  }
  const text = verdict.fixedTotal > 0
      ? formatWon(verdict.fixedTotal)
      : fillMessage(LottoMessages.RANK_WON, { rank: verdict.bestRank });
  return { text, isHighlighted: false, hasPrize: true };
}
