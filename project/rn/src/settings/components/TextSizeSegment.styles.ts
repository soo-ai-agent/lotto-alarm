import { palette, radius, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const textSizeSegmentStyles = (theme: Theme) => ({
  rowTitle: { ...typeScale.body, fontWeight: '600' as const, color: theme.ink },
  textSizeBlock: { paddingHorizontal: space.xl, paddingVertical: space.lg, gap: space.md },
  segment: { flexDirection: 'row' as const, gap: space.sm },
  segmentItem: (isSelected: boolean) => {
    let backgroundColor: string = theme.secondaryBg;
    if (isSelected) {
      backgroundColor = palette.brand;
    }
    return {
      flex: 1,
      alignItems: 'center' as const,
      paddingVertical: space.md,
      borderRadius: radius.sm,
      backgroundColor,
    };
  },
  segmentLabel: (isSelected: boolean) => {
    let color: string = theme.secondaryInk;
    if (isSelected) {
      color = palette.onBrand;
    }
    return {
      ...typeScale.body,
      fontWeight: '600' as const,
      color,
    };
  },
});
