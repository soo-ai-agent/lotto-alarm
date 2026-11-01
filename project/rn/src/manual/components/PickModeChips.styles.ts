import { palette, radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const pickModeChipsStyles = (theme: Theme) => ({
  modeRow: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm, paddingHorizontal: space.xl, paddingTop: space.lg },
  modeChip: (isActive: boolean) => {
    let backgroundColor: string = theme.band;
    if (isActive) {
      backgroundColor = palette.brand;
    }
    return {
      paddingHorizontal: space.md + 2,
      paddingVertical: space.sm,
      borderRadius: radius.pill,
      backgroundColor,
    };
  },
  modeLabel: (isActive: boolean) => {
    let color: string = theme.sub;
    if (isActive) {
      color = palette.onBrand;
    }
    return {
      ...fontSizeWithLineHeight(fontStep.sm),
      fontWeight: '600' as const,
      color,
    };
  },
});
