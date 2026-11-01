import { radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

/** 알약 높이가 약 36pt 라 위아래로 늘려 누르는 영역 44pt 를 지킨다 */
const TOUCH_SLOP: number = 4;

export const settingsButtonStyles = (theme: Theme) => ({
  button: {
    backgroundColor: theme.band,
    paddingHorizontal: space.md + 2,
    paddingVertical: space.sm,
    borderRadius: radius.pill,
  },
  hitSlop: TOUCH_SLOP,
  label: { ...fontSizeWithLineHeight(fontStep.sm), fontWeight: '600' as const, color: theme.sub },
});
