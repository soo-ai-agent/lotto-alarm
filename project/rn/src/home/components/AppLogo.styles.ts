import { Animated } from 'react-native';
import { logoMarkRatio, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const appLogoStyles = (theme: Theme) => ({
  swing: (rotate: Animated.AnimatedInterpolation<string>) => ({ transform: [{ rotate }] }),
  logo: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  logoMark: { width: logoMarkRatio.width, height: logoMarkRatio.height },
  logoName: { fontFamily: typeScale.display.fontFamily, ...fontSizeWithLineHeight(40), color: theme.ink },
});
