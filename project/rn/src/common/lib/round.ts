const FIRST_ROUND_DRAW_UTC = Date.UTC(2002, 11, 7, 11, 35);
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
const SALES_OPEN_OFFSET_MS = 9.5 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;
const KST_OFFSET_MS = 9 * 60 * 60 * 1000;
const TIME_ZONE = 'Asia/Seoul';

export function drawAt(round: number): Date {
  return new Date(FIRST_ROUND_DRAW_UTC + (round - 1) * WEEK_MS);
}

export function currentRound(now: Date = new Date()): number {
  const elapsed = now.getTime() - FIRST_ROUND_DRAW_UTC;
  const drawnRound = Math.floor(elapsed / WEEK_MS) + 1;
  if (drawnRound < 1) {
    return 1;
  }
  const sinceDraw = elapsed - (drawnRound - 1) * WEEK_MS;
  return sinceDraw < SALES_OPEN_OFFSET_MS ? drawnRound : drawnRound + 1;
}

export function isDrawn(round: number, now: Date = new Date()): boolean {
  return now.getTime() >= drawAt(round).getTime();
}

/** 실물 용지가 존재할 수 있는 회차인가 — 판매된 적 없는 미래 회차를 거른다 */
export function isSellableRound(round: number, now: Date = new Date()): boolean {
  return round >= 1 && round <= currentRound(now);
}

/**
 * 추첨 결과 알림을 띄울 KST 시각. 추첨(토 20:35)이 끝나고 결과가 올라올 여유를 둔다.
 * weekday 는 1 = 일요일인 expo-notifications 규약을 따른다.
 */
export const DRAW_ALERT_TIME = { weekday: 7, hour: 20, minute: 45 } as const;

export function latestDrawnRound(now: Date = new Date()): number {
  const round = currentRound(now);
  return isDrawn(round, now) ? round : round - 1;
}

export function daysUntilDraw(round: number, now: Date = new Date()): number {
  return Math.max(0, toKstDayIndex(drawAt(round)) - toKstDayIndex(now));
}

/** 추첨 시각까지 남은 시간. 지났으면 전부 0 */
export function timeUntilDraw(
  round: number,
  now: Date = new Date(),
): { days: number; hours: number; minutes: number; seconds: number } {
  const remaining = drawAt(round).getTime() - now.getTime();
  if (remaining <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  const totalSeconds = Math.floor(remaining / 1000);
  return {
    days: Math.floor(totalSeconds / (24 * 60 * 60)),
    hours: Math.floor(totalSeconds / (60 * 60)) % 24,
    minutes: Math.floor(totalSeconds / 60) % 60,
    seconds: totalSeconds % 60,
  };
}

function toKstDayIndex(date: Date): number {
  return Math.floor((date.getTime() + KST_OFFSET_MS) / DAY_MS);
}

export function formatDrawDate(round: number): string {
  const parts = toKstParts(drawAt(round));
  return `${parts.month}월 ${parts.day}일`;
}

export function formatDrawDateWithYear(round: number): string {
  const parts = toKstParts(drawAt(round));
  return `${parts.year}년 ${parts.month}월 ${parts.day}일`;
}

export function formatDrawDateTime(round: number): string {
  return `${formatDrawDate(round)} 토요일 오후 8시 35분`;
}

export function formatRegisteredDate(registeredAt: string): string {
  const parts = toKstParts(new Date(registeredAt));
  return `${Number(parts.month)}월 ${Number(parts.day)}일`;
}

export function formatMonthKey(round: number): string {
  const parts = toKstParts(drawAt(round));
  return `${parts.year}년 ${parts.month}월`;
}

function toKstParts(date: Date): { year: string; month: string; day: string } {
  const read = (option: Intl.DateTimeFormatOptions): string =>
    new Intl.DateTimeFormat('ko-KR', { timeZone: TIME_ZONE, ...option })
      .format(date)
      .replace(/\D/g, '');
  return {
    year: read({ year: 'numeric' }),
    month: read({ month: 'numeric' }),
    day: read({ day: 'numeric' }),
  };
}
