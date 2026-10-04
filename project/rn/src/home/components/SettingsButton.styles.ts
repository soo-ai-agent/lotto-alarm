import { palette, radius, type as typeScale } from '../../common/design/tokens';
/** 원 지름 — 안의 톱니가 옆 글자 높이만큼 커도 여백이 남는 크기 */
const SETTINGS_BUTTON_SIZE = 40;
/** 원은 작아도 누르는 영역은 권장 최소 크기(44)를 지킨다 */
const TOUCH_TARGET_SIZE = 44;
/**
 * ⚙︎ 글리프는 글자 칸의 65% 만 그린다(실측 17pt 에서 29px vs 한글 45px).
 * 옆 앱 이름 글자 높이와 맞추려면 글자 크기를 그만큼 키워야 한다.
 */
const GEAR_GLYPH_SCALE = 1.5;

export const settingsButtonStyles = () => ({
  settingsButton: {
    width: SETTINGS_BUTTON_SIZE,
    height: SETTINGS_BUTTON_SIZE,
    borderRadius: radius.pill,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: palette.brand,
  },
  settingsHitSlop: (TOUCH_TARGET_SIZE - SETTINGS_BUTTON_SIZE) / 2,
  settingsIcon: { fontSize: typeScale.section.fontSize * GEAR_GLYPH_SCALE, color: palette.onBrand },
});
