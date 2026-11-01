import { interaction, space } from '../../common/design/tokens';

const GRID_MAX_WIDTH: number = 440;
const GRID_GAP: number = space.xs;
const GRID_PADDING: number = space.lg;
const DIMMED_OPACITY: number = 0.35;

export const numberPadStyles = () => ({
  keyGrid: {
    width: '100%' as const,
    maxWidth: GRID_MAX_WIDTH,
    alignSelf: 'center' as const,
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: GRID_GAP,
    paddingHorizontal: GRID_PADDING,
    paddingTop: space.md,
  },
  key: (isDimmed: boolean, isPressed: boolean) => {
    let opacity: number = 1;
    if (isDimmed) {
      opacity = DIMMED_OPACITY;
    }
    return { opacity: isPressed ? interaction.pressedOpacity : opacity };
  },
  /** 작은 폰은 6열로 바꿔 44pt 터치 영역을 확보하고 태블릿에서는 폭을 제한한다 */
  keySize: (windowWidth: number) =>
    Math.floor((Math.min(windowWidth, GRID_MAX_WIDTH) - GRID_PADDING * 2 -
      GRID_GAP * ((windowWidth < 364 ? 6 : 7) - 1)) / (windowWidth < 364 ? 6 : 7)),
});
