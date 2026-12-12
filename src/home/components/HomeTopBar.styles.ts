import { size, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const LOGO_SIZE: number = 30;
const LOGO_TILE_SIZE: number = 34;
const LOGO_TILE_RADIUS: number = 9;
const SETTINGS_BUTTON_SIZE: number = 48;

export const homeTopBarStyles = (theme: Theme) => ({
  bar: {
    height: size.bar,
    paddingLeft: space.screen,
    paddingRight: space.sm,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
  },
  /** 로고가 남색이라 다크에서는 밝은 타일 위에 둔다 */
  logoTile: {
    width: LOGO_TILE_SIZE,
    height: LOGO_TILE_SIZE,
    borderRadius: LOGO_TILE_RADIUS,
    backgroundColor: theme.logoBg,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  logo: { width: LOGO_SIZE, height: LOGO_SIZE },
  settingsButton: {
    width: SETTINGS_BUTTON_SIZE,
    height: SETTINGS_BUTTON_SIZE,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  settingsIconSize: 24,
  settingsIconColor: theme.strong,
});
