import { radius, space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const pickModeChipsStyles = (theme: Theme) => ({
  modeRow: { flexDirection: 'row' as const, gap: space.sm, paddingHorizontal: space.xl, paddingTop: space.lg },
  modeChip: (isActive: boolean) => {
    let backgroundColor: string = theme.band;
    if (isActive) {
      backgroundColor = theme.ink;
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
      color = theme.bg;
    }
    return {
      ...fontSizeWithLineHeight(15),
      fontWeight: '600' as const,
      color,
    };
  },
});
