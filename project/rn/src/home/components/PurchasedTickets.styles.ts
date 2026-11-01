import { space } from '../../common/design/tokens';

export const purchasedTicketsStyles = () => ({
  // '구매 용지' 제목을 지운 자리 — 위 덩어리(머리글·당첨번호 카드)와 붙지 않게 간격만 남긴다
  section: { paddingTop: space.lg },
  // 칸마다 키가 달라도 제 높이로 위에 붙는다 — 늘이면 짧은 용지 카드가 길게 늘어난다
  pagerContent: { alignItems: 'flex-start' as const },
  page: (width: number) => ({ width }),
});
