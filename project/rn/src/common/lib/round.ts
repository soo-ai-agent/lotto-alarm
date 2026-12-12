const FIRST_ROUND_DRAW_UTC: number = Date.UTC(2002, 11, 7, 11, 35);
const WEEK_MS: number = 7 * 24 * 60 * 60 * 1000;
const SALES_OPEN_OFFSET_MS: number = 9.5 * 60 * 60 * 1000;
const TIME_ZONE: string = 'Asia/Seoul';
/** 판매는 추첨(토 20:35) 35분 전인 토 20:00 에 마감한다 — 동행복권 이용안내 */
const SALES_CLOSE_BEFORE_DRAW_MS: number = 35 * 60 * 1000;

/** 추첨(토 20:35) 뒤 결과가 올라올 여유를 둔 KST 시각. weekday 는 1 = 일요일(expo-notifications 규약) */
export const DRAW_ALERT_TIME = { weekday: 7, hour: 20, minute: 45 } as const;

export function drawAt(round: number): Date {
  return new Date(FIRST_ROUND_DRAW_UTC + (round - 1) * WEEK_MS);
}

export function currentRound(now: Date = new Date()): number {
  const elapsed: number = now.getTime() - FIRST_ROUND_DRAW_UTC;
  const drawnRound: number = Math.floor(elapsed / WEEK_MS) + 1;
  if (drawnRound < 1) {
    return 1;
  }
  const sinceDraw: number = elapsed - (drawnRound - 1) * WEEK_MS;
  if (sinceDraw < SALES_OPEN_OFFSET_MS) {
    return drawnRound;
  }
  return drawnRound + 1;
}

export function isDrawn(round: number, now: Date = new Date()): boolean {
  return now.getTime() >= drawAt(round).getTime();
}

export function salesCloseAt(round: number): Date {
  return new Date(drawAt(round).getTime() - SALES_CLOSE_BEFORE_DRAW_MS);
}

export function isSalesClosed(round: number, now: Date = new Date()): boolean {
  return now.getTime() >= salesCloseAt(round).getTime();
}

export function isSellableRound(round: number, now: Date = new Date()): boolean {
  return round >= 1 && round <= currentRound(now);
}

export function latestDrawnRound(now: Date = new Date()): number {
  const round: number = currentRound(now);
  if (isDrawn(round, now)) {
    return round;
  }
  return round - 1;
}

export interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export function timeLeftUntil(moment: Date, now: Date = new Date()): TimeLeft {
  const remaining: number = moment.getTime() - now.getTime();
  if (remaining <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds: number = Math.floor(remaining / 1000);
  return {
    days: Math.floor(totalSeconds / (24 * 60 * 60)),
    hours: Math.floor(totalSeconds / (60 * 60)) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
  };
}

export function formatDrawDate(round: number): string {
  const parts: KstParts = toKstParts(drawAt(round));
  return `${parts.month}월 ${parts.day}일`;
}

/** '2026.12.05.' — 회차 이동과 회차 목록에서 회차 옆에 적는 추첨일 */
export function formatDrawDateDots(round: number): string {
  const parts: KstParts = toKstParts(drawAt(round));
  return `${parts.year}.${parts.month.padStart(2, '0')}.${parts.day.padStart(2, '0')}.`;
}

export function formatRegisteredDate(registeredAt: string): string {
  const parts: KstParts = toKstParts(new Date(registeredAt));
  return `${parts.month}월 ${parts.day}일`;
}

const DAY_MS: number = 24 * 60 * 60 * 1000;
/** 추첨은 토요일이고 당첨금은 다음 영업일인 월요일부터 준다 */
const PAYOUT_START_AFTER_DRAW_MS: number = 2 * DAY_MS;

/**
 * 당첨금을 받을 수 있는 마지막 날 — 지급개시일(추첨 다음 영업일)부터 1년. '2027년 12월 7일(화)'
 * ponytail: 공휴일은 세지 않는다. 월요일이 공휴일인 회차는 실제 기한이 하루 늦다 — 공휴일 표가 필요해지면 넣는다
 */
export function formatPayoutDeadline(round: number): string {
  const start: KstParts = toKstParts(new Date(drawAt(round).getTime() + PAYOUT_START_AFTER_DRAW_MS));
  // KST 달력 날짜의 정오 — 어느 시간대에서 계산해도 같은 날짜가 나온다
  const deadline: Date = new Date(Date.UTC(Number(start.year) + 1, Number(start.month) - 1, Number(start.day), 3));
  const parts: KstParts = toKstParts(deadline);
  const weekday: string = new Intl.DateTimeFormat('ko-KR', { timeZone: TIME_ZONE, weekday: 'short' }).format(deadline);
  return `${parts.year}년 ${parts.month}월 ${parts.day}일(${weekday})`;
}

interface KstParts {
  year: string;
  month: string;
  day: string;
}

function toKstParts(date: Date): KstParts {
  function read(option: Intl.DateTimeFormatOptions): string {
    return new Intl.DateTimeFormat('ko-KR', { timeZone: TIME_ZONE, ...option })
      .format(date)
      .replace(/\D/g, '');
  }
  return {
    year: read({ year: 'numeric' }),
    month: read({ month: 'numeric' }),
    day: read({ day: 'numeric' }),
  };
}
