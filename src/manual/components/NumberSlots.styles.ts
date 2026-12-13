import { ballSize, radius, size, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const numberSlotsStyles = (theme: Theme) => ({
  well: {
    backgroundColor: theme.well,
    borderRadius: radius.card,
    padding: space.lg,
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    gap: space.xs,
  },
  /** 번호 공과 같은 크기 — 글자 크기 설정의 배율을 함께 따른다 */
  emptySlot: (scale: number) => {
    const diameter: number = ballSize.draw * scale;
    return {
      width: diameter,
      height: diameter,
      borderRadius: diameter / 2,
      borderWidth: size.winBorder,
      borderStyle: 'dashed' as const,
      borderColor: theme.outline,
    };
  },
});
