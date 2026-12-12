import { space } from '../common/design/tokens';
import type { Theme } from '../common/design/tokens';

/** 앵커 적응형 배너의 가장 낮은 높이 — 불러오는 동안 자리를 잡아 둔다. 실제 높이는 SDK 가 정한다 */
const BANNER_MIN_HEIGHT: number = 50;

export const adBannerStyles = (theme: Theme) => ({
  /** 주요 버튼을 누르려다 광고를 누르지 않게 띄운다 — AdMob 실수 클릭 정책 */
  block: { paddingTop: space.xl },
  divider: { height: 1, backgroundColor: theme.line },
  // 불러오는 중에도 불투명 바탕으로 자리를 유지한다 — 로딩 표시는 하지 않는다
  slot: { minHeight: BANNER_MIN_HEIGHT, alignItems: 'center' as const, backgroundColor: theme.surface },
});
