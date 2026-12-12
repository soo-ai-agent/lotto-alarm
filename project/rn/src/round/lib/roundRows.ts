import { formatDrawDateDots } from '../../common/lib/round';
import { judgeTickets, toDrawState } from '../../common/lib/lottoRules';
import { fillMessage } from '../../common/lib/fillMessage';
import { listRounds } from '../../common/lib/roundList';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { RoundNavMessages, RoundSelectMessages } from '../enums/messages';
import type { DrawByRound, DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

export interface RoundRowView {
  round: number;
  roundLabel: string;
  dateLabel: string;
  /** 용지를 등록하지 않은 회차는 빈 문자열 */
  summary: string;
  hasTicket: boolean;
  isSelected: boolean;
  onSelect: () => void;
}

export interface SavedRecords {
  tickets: Ticket[];
  draws: DrawByRound;
}

export interface RoundChoice {
  selectedRound: number;
  select: (round: number) => void;
}

/** latest — 이번 회차. 거기서부터 roundCount 개를 거슬러 내려가고, 더 오래된 회차도 용지가 있으면 넣는다 */
export function toRoundRows(
  records: SavedRecords,
  latest: number,
  roundCount: number,
  choice: RoundChoice,
): RoundRowView[] {
  const ticketsByRound: Map<number, Ticket[]> = groupByRound(records.tickets);
  const rows: RoundRowView[] = [];
  for (const round of listRounds(latest, [...ticketsByRound.keys()], roundCount)) {
    const tickets: Ticket[] = ticketsByRound.get(round) ?? [];
    let dateLabel: string = formatDrawDateDots(round);
    if (round === latest) {
      dateLabel = fillMessage(RoundSelectMessages.CURRENT_ROUND_DATE, { drawDate: dateLabel });
    }
    let summary: string = '';
    if (tickets.length > 0) {
      summary = toSummary(tickets, toDrawState(records.draws, round, false));
    }
    rows.push({
      round,
      roundLabel: fillMessage(RoundNavMessages.ROUND, { round }),
      dateLabel,
      summary,
      hasTicket: tickets.length > 0,
      isSelected: round === choice.selectedRound,
      onSelect: () => choice.select(round),
    });
  }
  return rows;
}

export function onlyWithTicket(rows: RoundRowView[]): RoundRowView[] {
  return rows.filter((row) => row.hasTicket);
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

function toSummary(tickets: Ticket[], drawState: DrawState): string {
  const count: number = tickets.length;
  if (drawState.status !== DrawStatus.DRAWN) {
    return fillMessage(RoundSelectMessages.WAITING, { count });
  }
  const verdict: TicketVerdict = judgeTickets(tickets, drawState.draw);
  if (verdict.bestRank === Rank.NONE) {
    return fillMessage(RoundSelectMessages.NOT_WON, { count });
  }
  return fillMessage(RoundSelectMessages.WON, { count, rank: verdict.bestRank });
}
