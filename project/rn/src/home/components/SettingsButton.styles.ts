import { radius, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

/** 원 지름 — 안의 톱니가 옆 글자 높이만큼 커도 여백이 남는 크기 */
const SETTINGS_BUTTON_SIZE: number = 40;
const TOUCH_TARGET_SIZE: number = 44;
/** ⚙︎ 글리프는 글자 칸의 65% 만 그려(실측 17pt 에서 29px vs 한글 45px) 옆 글자 높이에 맞추려면 키워야 한다 */
const GEAR_GLYPH_SCALE: number = 1.5;

export const settingsButtonStyles = (theme: Theme) => ({
  settingsButton: {
    width: SETTINGS_BUTTON_SIZE,
    height: SETTINGS_BUTTON_SIZE,
    borderRadius: radius.pill,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: theme.band,
  },
  settingsHitSlop: (TOUCH_TARGET_SIZE - SETTINGS_BUTTON_SIZE) / 2,
  settingsIcon: { ...fontSizeWithLineHeight(typeScale.section.fontSize * GEAR_GLYPH_SCALE), color: theme.sub },
});
