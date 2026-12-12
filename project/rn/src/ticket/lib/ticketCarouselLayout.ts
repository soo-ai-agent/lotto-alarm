import { size, space } from '../../common/design/tokens';

/** 여러 장일 때 카드 폭 — 왼쪽 화면 여백과 카드 사이 간격을 빼고, 다음 장이 살짝 보일 만큼 남긴다 */
export function ticketCardWidth(windowWidth: number): number {
  return windowWidth - space.screen - size.ticketGap - size.ticketPeek;
}

/** 한 장을 넘길 때 움직이는 거리 */
export function ticketPageWidth(windowWidth: number): number {
  return ticketCardWidth(windowWidth) + size.ticketGap;
}
