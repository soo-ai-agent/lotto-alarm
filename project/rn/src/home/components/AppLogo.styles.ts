import { logoMarkRatio, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const appLogoStyles = (theme: Theme) => ({
  logo: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  logoMark: { width: logoMarkRatio.width, height: logoMarkRatio.height },
  logoName: { ...typeScale.section, fontSize: 21, fontWeight: '800' as const, color: theme.ink },
});
