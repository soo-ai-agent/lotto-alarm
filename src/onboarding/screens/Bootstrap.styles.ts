import { palette, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const LOGO_TILE_RADIUS: number = 32;
const VERSION_BOTTOM: number = 40;

export const bootstrapStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.canvas },
  center: { flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const },
  /** 라이트에서는 바탕과 같아 보이지 않고, 다크에서만 흰 타일로 보인다 */
  logoTile: { padding: space.xl, borderRadius: LOGO_TILE_RADIUS, backgroundColor: palette.logoTile },
  logo: { width: 220, height: 200 },
  version: { ...typeScale.caption, marginBottom: VERSION_BOTTOM, textAlign: 'center' as const, color: theme.muted },
});
