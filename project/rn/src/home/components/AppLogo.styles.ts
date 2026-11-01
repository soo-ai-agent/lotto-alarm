import { Animated } from 'react-native';
import { logoMarkRatio, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const appLogoStyles = (theme: Theme) => ({
  swing: (rotate: Animated.AnimatedInterpolation<string>) => ({ transform: [{ rotate }] }),
  logo: { flexShrink: 1, minWidth: 0, flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  logoMark: { width: logoMarkRatio.width, height: logoMarkRatio.height },
  // 동글 서체는 글자가 줄 높이 안에서 위로 붙어 그려진다(실측 3pt) — 마크·설정 버튼과 세로 가운데를 맞춘다
  logoName: { flexShrink: 1, fontFamily: typeScale.display.fontFamily, ...fontSizeWithLineHeight(32), marginTop: 6, color: theme.ink },
});
