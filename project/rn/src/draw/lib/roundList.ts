/** 목록에 까는 회차 수. 회차·날짜만 먼저 보여주고 번호는 누른 회차만 받아온다 */
export const LISTED_ROUND_COUNT = 20;

/** 최신 추첨 회차부터 거슬러 올라간다. 1회차 아래로는 내려가지 않는다 */
export function listRounds(latest: number, count: number = LISTED_ROUND_COUNT): number[] {
  const rounds: number[] = [];
  for (let index = 0; index < count; index += 1) {
    const round = latest - index;
    if (round < 1) {
      break;
    }
    rounds.push(round);
  }
  return rounds;
}
