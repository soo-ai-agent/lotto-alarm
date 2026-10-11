import {
  drawAt, formatDrawDate, formatDrawDateTime, formatDrawYear, isDrawn, isSalesClosed, salesCloseAt, timeLeftUntil,
  type TimeLeft
} from '../../common/lib/round';
import { formatWon, judgeTickets } from '../../common/lib/lottoRules';
import { fillMessage } from '../../common/lib/fillMessage';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import { EmptyStateMessages, HomeHeadlineMessages, HomeMessages } from '../enums/messages';
import type { Draw, DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

interface HeroSource {
  round: number;
  now: Date;
  tickets: Ticket[];
  drawState: DrawState;
}

// 홈 머리글은 모든 경우가 같은 틀이다 — 라벨('추첨일자') · 연도까지 적은 일시 · 결론 한 줄 · 덧붙일 말
export interface HeroLabels {
  /** '추첨일자'·'판매 마감일자'. 빈 홈에서만 빈 문자열 */
  label: string;
  /** 라벨이 가리키는 일시. 빈 홈에서만 빈 문자열 */
  date: string;
  headline: string;
  /** 덧붙일 말(당첨금 집계 중·빈 홈 안내)이 있을 때만, 아니면 빈 문자열 */
  subline: string;
  /** 남은 시간이 1시간 아래로 내려가면 시간을 빨간색으로 그린다 */
  isUrgent: boolean;
}

interface HeroDate {
  label: string;
  date: string;
}

interface Countdown {
  headline: string;
  isUrgent: boolean;
}


export function toHeroLabels({ round, now, tickets, drawState }: HeroSource): HeroLabels {
  const drawDate: HeroDate = toDrawDate(round);
  if (tickets.length === 0) {
    return toNotBoughtLabels(round, now, drawDate);
  }
  if (drawState.status === DrawStatus.CHECKING) {
    return { ...drawDate, headline: HomeHeadlineMessages.CHECKING, subline: '', isUrgent: false };
  }
  // 추첨 시각은 지났는데 결과를 아직 못 받았으면 0분 0초에 멈춰 있지 않고 추첨 중이라고 말한다
  if (drawState.status === DrawStatus.WAITING && isDrawn(round, now)) {
    return { ...drawDate, headline: HomeHeadlineMessages.DRAWING, subline: '', isUrgent: false };
  }
  if (drawState.status === DrawStatus.WAITING) {
    return { ...drawDate, subline: '', ...toCountdown(drawAt(round), now) };
  }
  const verdict: TicketVerdict = judgeTickets(tickets, drawState.draw);
  let subline: string = '';
  // 1~3등 금액은 추첨 뒤 집계해 발표한다 — 그 전에는 등수만 말하고 금액이 곧 채워진다고 알린다
  if (verdict.bestRank !== Rank.NONE && verdict.prizeTotal === 0) {
    subline = HomeMessages.PRIZE_PENDING_LINE;
  }
  return { ...drawDate, headline: toResultHeadline(verdict), subline, isUrgent: false };
}

function toNotBoughtLabels(round: number, now: Date, drawDate: HeroDate): HeroLabels {
  if (!isSalesClosed(round, now)) {
    const date: string = fillMessage(HomeHeadlineMessages.SALES_CLOSE_DATE, {
      year: formatDrawYear(round), drawDate: formatDrawDate(round),
    });
    return { label: HomeHeadlineMessages.SALES_CLOSE_LABEL, date, subline: '', ...toCountdown(salesCloseAt(round), now) };
  }
  if (!isDrawn(round, now)) {
    return { ...drawDate, headline: HomeHeadlineMessages.SALES_CLOSED, subline: '', isUrgent: false };
  }
  return { ...drawDate, headline: HomeHeadlineMessages.NO_TICKET_IN_ROUND, subline: '', isUrgent: false };
}

function toDrawDate(round: number): HeroDate {
  const date: string = fillMessage(HomeHeadlineMessages.DRAW_DATE, {
    year: formatDrawYear(round), drawDateTime: formatDrawDateTime(round),
  });
  return { label: HomeHeadlineMessages.DRAW_LABEL, date };
}

function toResultHeadline(verdict: TicketVerdict): string {
  if (verdict.bestRank === Rank.NONE) {
    return HomeHeadlineMessages.NOT_WON;
  }
  if (verdict.prizeTotal > 0) {
    const prize: string = formatWon(verdict.prizeTotal);
    return fillMessage(HomeHeadlineMessages.WON_PRIZE, { prize });
  }
  return fillMessage(HomeHeadlineMessages.WON_RANK, { rank: verdict.bestRank });
}

/** 1시간 아래로 내려가면 분·초로 세면서 빨간색으로 바꾼다 */
function toCountdown(moment: Date, now: Date): Countdown {
  const remaining: TimeLeft = timeLeftUntil(moment, now);
  if (remaining.days === 0 && remaining.hours === 0) {
    return { headline: fillMessage(HomeHeadlineMessages.REMAINING_MINUTES, { ...remaining }), isUrgent: true };
  }
  if (remaining.days === 0) {
    return { headline: fillMessage(HomeHeadlineMessages.REMAINING_HOURS, { ...remaining }), isUrgent: false };
  }
  return { headline: fillMessage(HomeHeadlineMessages.REMAINING_DAYS, { ...remaining }), isUrgent: false };
}

interface HomeContentSource extends HeroSource {
  /** 기기에 용지가 하나도 없다 */
  hasNoTicket: boolean;
  isCurrentRound: boolean;
}

export interface HomeContent {
  /** 용지가 하나도 없는데 이번 회차를 보고 있으면 첫 사용 안내를 그린다 */
  isEmptyHome: boolean;
  heroLabels: HeroLabels;
  roundSelectLabel: string;
  /** 고른 회차의 추첨이 끝났을 때만 당첨번호 카드를 그린다 — 아니면 빈 목록 */
  drawnNumbers: Draw[];
  ctaLabel: HomeMessages;
}

export function toHomeContent(source: HomeContentSource): HomeContent {
  const { round, tickets, drawState, hasNoTicket, isCurrentRound } = source;
  const isEmptyHome: boolean = hasNoTicket && isCurrentRound;
  let heroLabels: HeroLabels = toHeroLabels(source);
  if (isEmptyHome) {
    heroLabels = {
      label: '', date: '', headline: EmptyStateMessages.NO_TICKET_TITLE, subline: EmptyStateMessages.NO_TICKET_BODY,
      isUrgent: false,
    };
  }
  let roundSelectLabel: string = fillMessage(HomeMessages.ROUND_SELECT, { round });
  if (isCurrentRound) {
    roundSelectLabel = fillMessage(HomeMessages.ROUND_SELECT_CURRENT, { round });
  }
  const drawnNumbers: Draw[] = [];
  if (drawState.status === DrawStatus.DRAWN) {
    drawnNumbers.push(drawState.draw);
  }
  return {
    isEmptyHome, heroLabels, roundSelectLabel, drawnNumbers,
    ctaLabel: toCtaLabel(hasNoTicket, isCurrentRound && tickets.length === 0),
  };
}

/** 등록 버튼은 스캔·직접 입력 둘 다로 이어진다 — 이번 회차를 아직 안 샀으면 구매를 이어서 말한다 */
function toCtaLabel(hasNoTicket: boolean, isCurrentRoundNotBought: boolean): HomeMessages {
  if (hasNoTicket) {
    return HomeMessages.FIRST_TICKET_CTA;
  }
  if (isCurrentRoundNotBought) {
    return HomeMessages.REGISTER_CTA;
  }
  return HomeMessages.ADD_TICKET_CTA;
}
