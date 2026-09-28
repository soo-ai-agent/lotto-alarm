/** 목록에 까는 최근 회차 수. 이보다 오래된 회차는 용지를 등록한 회차만 더한다 */
export const LISTED_ROUND_COUNT = 20;

/**
 * 이전 회차 목록에 올릴 회차. 최신 추첨 회차부터 거슬러 올라가고(1회차 아래로는 내려가지 않는다),
 * 그보다 오래됐어도 용지를 등록한 회차는 넣는다. 최신순, 중복 없음.
 */
export function listHistoryRounds(
  latest: number,
  ticketRounds: number[],
  count: number = LISTED_ROUND_COUNT,
): number[] {
  const rounds = new Set<number>();
  for (let index = 0; index < count; index += 1) {
    const round = latest - index;
    if (round < 1) {
      break;
    }
    rounds.add(round);
  }
  for (const round of ticketRounds) {
    if (round <= latest) {
      rounds.add(round);
    }
  }
  return [...rounds].sort((left, right) => right - left);
}
