import { palette, radius, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const roundFilterChipsStyles = (theme: Theme) => ({
  bar: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm, paddingHorizontal: space.xl, paddingBottom: space.sm },
  chip: (isSelected: boolean) => {
    let backgroundColor: string = theme.band;
    if (isSelected) {
      backgroundColor = palette.brand;
    }
    return {
      paddingHorizontal: space.md + 2,
      paddingVertical: space.sm - 1,
      borderRadius: radius.pill,
      backgroundColor,
    };
  },
  label: (isSelected: boolean) => {
    let color: string = theme.sub;
    if (isSelected) {
      color = palette.onBrand;
    }
    return {
      ...typeScale.caption,
      fontWeight: '700' as const,
      color,
    };
  },
});
