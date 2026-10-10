import {
  drawAt, formatDrawDate, formatDrawDateTime, isDrawn, isSalesClosed, salesCloseAt, timeLeftUntil, type TimeLeft
} from '../../common/lib/round';
import { formatWon, judgeTickets } from '../../common/lib/lottoRules';
import { fillMessage } from '../../common/lib/fillMessage';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { HomeHeadlineMessages, HomeMessages } from '../enums/messages';
import type { Draw, DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

interface HeroSource {
  round: number;
  now: Date;
  tickets: Ticket[];
  drawState: DrawState;
}

export interface HeroLabels {
  /** 남은 시간을 셀 때만 무엇까지인지 적는 작은 줄, 아니면 빈 문자열 */
  lead: string;
  headline: string;
  subline: string;
}

export function toHeroLabels({ round, now, tickets, drawState }: HeroSource): HeroLabels {
  if (tickets.length === 0) {
    return toNotBoughtLabels(round, now);
  }
  const subline: string = formatDrawDateTime(round);
  if (drawState.status === DrawStatus.CHECKING) {
    return { lead: '', headline: fillMessage(HomeHeadlineMessages.CHECKING, { round }), subline };
  }
  if (drawState.status === DrawStatus.WAITING) {
    const lead: string = fillMessage(HomeHeadlineMessages.DRAW_LEAD, { round });
    return { lead, headline: toRemaining(drawAt(round), now), subline };
  }
  return { lead: '', headline: toResultHeadline(round, tickets, drawState.draw), subline };
}

function toNotBoughtLabels(round: number, now: Date): HeroLabels {
  if (!isSalesClosed(round, now)) {
    return {
      lead: fillMessage(HomeHeadlineMessages.SALES_CLOSE_LEAD, { round }),
      headline: toRemaining(salesCloseAt(round), now),
      subline: fillMessage(HomeMessages.SALES_CLOSE_LINE, { drawDate: formatDrawDate(round) }),
    };
  }
  if (!isDrawn(round, now)) {
    return {
      lead: '',
      headline: fillMessage(HomeHeadlineMessages.SALES_CLOSED, { round }),
      subline: fillMessage(HomeMessages.DRAW_AT_LINE, { drawDateTime: formatDrawDateTime(round) }),
    };
  }
  const headline: string = fillMessage(HomeHeadlineMessages.NO_TICKET_IN_ROUND, { round });
  return { lead: '', headline, subline: formatDrawDateTime(round) };
}

function toResultHeadline(round: number, tickets: Ticket[], draw: Draw): string {
  const verdict: TicketVerdict = judgeTickets(tickets, draw);
  if (verdict.bestRank === Rank.NONE) {
    return fillMessage(HomeHeadlineMessages.NOT_WON, { round });
  }
  if (verdict.fixedTotal > 0) {
    const prize: string = formatWon(verdict.fixedTotal);
    return fillMessage(HomeHeadlineMessages.WON_PRIZE, { round, prize });
  }
  return fillMessage(HomeHeadlineMessages.WON_RANK, { round, rank: verdict.bestRank });
}

function toRemaining(moment: Date, now: Date): string {
  const remaining: TimeLeft = timeLeftUntil(moment, now);
  if (remaining.days === 0 && remaining.hours === 0) {
    return fillMessage(HomeHeadlineMessages.REMAINING_MINUTES, { ...remaining });
  }
  if (remaining.days === 0) {
    return fillMessage(HomeHeadlineMessages.REMAINING_HOURS, { ...remaining });
  }
  return fillMessage(HomeHeadlineMessages.REMAINING_DAYS, { ...remaining });
}
