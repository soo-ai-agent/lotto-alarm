import { formatDrawDate } from '../../common/lib/round';
import { formatWon, judgeTicket, toDrawState } from '../../common/lib/lottoRules';
import { fillMessage } from '../../common/lib/fillMessage';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { TicketDetailMessages } from '../enums/messages';
import { TicketDetailKind } from '../enums/ticketDetail';
import { toTicketCards, type TicketCardView } from './ticketCards';
import type { Draw, DrawByRound, DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

export type TicketDetailContent =
  | { kind: TicketDetailKind.EMPTY }
  | { kind: TicketDetailKind.WAITING; roundLine: string; headline: string; card: TicketCardView }
  | { kind: TicketDetailKind.DRAWN; roundLine: string; headline: string; card: TicketCardView; draw: Draw };

export function toTicketDetailContent(tickets: Ticket[], draws: DrawByRound, id: string): TicketDetailContent {
  const ticket: Ticket | undefined = tickets.find((candidate) => candidate.id === id);
  if (ticket === undefined) {
    return { kind: TicketDetailKind.EMPTY };
  }
  const roundLine: string = toRoundLine(ticket);
  const drawState: DrawState = toDrawState(draws, ticket.round, false);
  const card: TicketCardView = toTicketCards([ticket], drawState)[0];
  if (drawState.status !== DrawStatus.DRAWN) {
    return { kind: TicketDetailKind.WAITING, roundLine, headline: TicketDetailMessages.WAITING_HEADLINE, card };
  }
  const draw: Draw = drawState.draw;
  return { kind: TicketDetailKind.DRAWN, roundLine, headline: toHeadline(ticket, draw), card, draw };
}

function toRoundLine(ticket: Ticket): string {
  const drawDate: string = formatDrawDate(ticket.round);
  return fillMessage(TicketDetailMessages.ROUND_LINE, { round: ticket.round, drawDate });
}

function toHeadline(ticket: Ticket, draw: Draw): string {
  const verdict: TicketVerdict = judgeTicket(ticket, draw);
  if (verdict.bestRank === Rank.NONE) {
    return TicketDetailMessages.NO_MATCH_HEADLINE;
  }
  if (verdict.fixedTotal > 0) {
    return fillMessage(TicketDetailMessages.WON_PRIZE, { prize: formatWon(verdict.fixedTotal) });
  }
  return fillMessage(TicketDetailMessages.WON_RANK, { rank: verdict.bestRank });
}
