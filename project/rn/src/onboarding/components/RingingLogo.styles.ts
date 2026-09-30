import { logoMarkRatio } from '../../common/design/tokens';

/** 스플래시의 로고는 머리줄(40pt)보다 크게 — 이 화면에는 로고뿐이다 */
const MARK_HEIGHT = 96;

export const ringingLogoStyles = () => ({
  mark: {
    width: (MARK_HEIGHT * logoMarkRatio.width) / logoMarkRatio.height,
    height: MARK_HEIGHT,
  },
});
