import { Animated } from 'react-native';
import { logoMarkRatio } from '../../common/design/tokens';

/** 스플래시의 로고는 머리줄(40pt)보다 크게 — 이 화면에는 로고뿐이다 */
const MARK_HEIGHT: number = 96;

export const ringingLogoStyles = () => ({
  swing: (rotate: Animated.AnimatedInterpolation<string>) => ({ transform: [{ rotate }] }),
  mark: {
    width: (MARK_HEIGHT * logoMarkRatio.width) / logoMarkRatio.height,
    height: MARK_HEIGHT,
  },
});
