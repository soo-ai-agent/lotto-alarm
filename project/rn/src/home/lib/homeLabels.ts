import { timeUntilDraw, type TimeUntilDraw } from '../../common/lib/round';
import { countGames, formatWon, judgeTickets } from '../../common/lib/lottoRules';
import { fillMessage } from '../../common/lib/fillMessage';
import { HOME_GAME_LIMIT, toHomeTickets } from './homeTickets';
import { toTicketCards, type TicketCardView } from '../../ticket/lib/ticketCards';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { DrawResultMessages } from '../../draw/enums/messages';
import { HomeHeadlineMessages, HomeMessages } from '../enums/messages';
import { CurrentTicketsMessages } from '../../ticket/enums/messages';
import type { DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

export function toStatusLabel(drawState: DrawState, ticketCount: number): string {
  if (ticketCount === 0) {
    return DrawResultMessages.NOT_REGISTERED;
  }
  if (drawState.status === DrawStatus.CHECKING) {
    return DrawResultMessages.CHECKING;
  }
  if (drawState.status === DrawStatus.WAITING) {
    return DrawResultMessages.WAITING_DRAW;
  }
  return DrawResultMessages.DONE;
}

interface HeadlineSource {
  round: number;
  now: Date;
  tickets: Ticket[];
  drawState: DrawState;
}

export function toHeadline({ round, now, tickets, drawState }: HeadlineSource): string {
  if (tickets.length === 0) {
    return fillMessage(HomeHeadlineMessages.NO_TICKET_IN_ROUND, { round });
  }
  if (drawState.status === DrawStatus.CHECKING) {
    return fillMessage(HomeHeadlineMessages.CHECKING, { round });
  }
  if (drawState.status === DrawStatus.WAITING) {
    return toCountdownHeadline(round, now);
  }
  const verdict: TicketVerdict = judgeTickets(tickets, drawState.draw);
  if (verdict.bestRank === Rank.NONE) {
    return fillMessage(HomeHeadlineMessages.NOT_WON, { round });
  }
  if (verdict.fixedTotal > 0) {
    const prize: string = formatWon(verdict.fixedTotal);
    return fillMessage(HomeHeadlineMessages.WON_PRIZE, { round, prize });
  }
  return fillMessage(HomeHeadlineMessages.WON_RANK, { round, rank: verdict.bestRank });
}

function toCountdownHeadline(round: number, now: Date): string {
  const remaining: TimeUntilDraw = timeUntilDraw(round, now);
  if (remaining.days === 0 && remaining.hours === 0) {
    return fillMessage(HomeHeadlineMessages.COUNTDOWN_MINUTES, { round, ...remaining });
  }
  if (remaining.days === 0) {
    return fillMessage(HomeHeadlineMessages.COUNTDOWN_HOURS, { round, ...remaining });
  }
  return fillMessage(HomeHeadlineMessages.COUNTDOWN_DAYS, { round, ...remaining });
}

export interface PurchasedTicketsLabels {
  cards: TicketCardView[];
  /** 용지가 2장 이상일 때만 장수를 보여주고, 아니면 빈 문자열 */
  countLabel: string;
  /** 홈에 다 담기지 않아 접은 게임이 있을 때만 있고, 아니면 빈 문자열 */
  moreGamesLabel: string;
}

export function toPurchasedTicketsLabels(tickets: Ticket[], drawState: DrawState): PurchasedTicketsLabels {
  let countLabel: string = '';
  if (tickets.length > 1) {
    countLabel = fillMessage(HomeMessages.TICKET_COUNT, { count: tickets.length });
  }
  let moreGamesLabel: string = '';
  const gameCount: number = countGames(tickets);
  if (gameCount > HOME_GAME_LIMIT) {
    moreGamesLabel = fillMessage(CurrentTicketsMessages.OPEN, { gameCount });
  }
  return { cards: toTicketCards(toHomeTickets(tickets), drawState), countLabel, moreGamesLabel };
}
