/**
 * 회차 주기.
 * 추첨은 매주 토요일 20:35 KST, 다음 회차 판매 시작은 일요일 06:00 KST.
 * "이번 회차" = 지금 판매 중인 회차. 추첨 후 일요일 06:00 전까지는 방금 추첨한 회차가 이번 회차다.
 */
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

/** 이미 추첨이 끝난 가장 최근 회차. 티켓이 없어도 지난 회차 결과를 보여주려고 쓴다 */
export function latestDrawnRound(now: Date = new Date()): number {
  const round = currentRound(now);
  return isDrawn(round, now) ? round : round - 1;
}

/** 추첨일까지 남은 날 수. 같은 날이면 0 (시:분이 아니라 KST 날짜로 센다) */
export function daysUntilDraw(round: number, now: Date = new Date()): number {
  return Math.max(0, toKstDayIndex(drawAt(round)) - toKstDayIndex(now));
}

function toKstDayIndex(date: Date): number {
  return Math.floor((date.getTime() + KST_OFFSET_MS) / DAY_MS);
}

export function formatDrawDate(round: number): string {
  const parts = toKstParts(drawAt(round));
  return `${parts.month}월 ${parts.day}일`;
}

export function formatDrawDateTime(round: number): string {
  return `${formatDrawDate(round)} 토요일 오후 8시 35분`;
}

/** 티켓을 등록한 날. 저장 시각은 ISO 문자열이다 */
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
