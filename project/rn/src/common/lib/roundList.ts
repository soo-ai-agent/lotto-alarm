/** 처음에 싣는 회차 수이자, 목록 끝에 닿을 때마다 더 싣는 회차 수 */
export const ROUND_PAGE_SIZE = 20;

export function listRounds(latest: number, ticketRounds: number[], count: number): number[] {
  const rounds: Set<number> = new Set();
  for (let index = 0; index < count; index += 1) {
    const round: number = latest - index;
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
