import { radius } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const WELL_HEIGHT: number = 380;
const SHOT_TOP: number = 28;
const SHOT_WIDTH: number = 240;
const SHOT_RADIUS: number = 24;

export const onboardingShotStyles = (theme: Theme) => ({
  /** 화면이 낮으면 그림 면이 먼저 줄어든다 — 제목과 버튼은 늘 보인다 */
  well: {
    height: WELL_HEIGHT,
    flexShrink: 1,
    borderRadius: radius.sheet,
    backgroundColor: theme.well,
    overflow: 'hidden' as const,
    alignItems: 'center' as const,
  },
  shot: {
    marginTop: SHOT_TOP,
    width: SHOT_WIDTH,
    height: WELL_HEIGHT - SHOT_TOP,
    borderTopLeftRadius: SHOT_RADIUS,
    borderTopRightRadius: SHOT_RADIUS,
  },
});
