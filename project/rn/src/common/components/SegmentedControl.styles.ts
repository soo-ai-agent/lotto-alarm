import { palette, radius, size, typeScale } from '../design/tokens';
import type { Theme } from '../design/tokens';

const GROUP_PADDING: number = 3;
const OPTION_RADIUS: number = 8;

export const segmentedControlStyles = (theme: Theme) => ({
  group: {
    flexDirection: 'row' as const,
    padding: GROUP_PADDING,
    borderRadius: radius.control,
    backgroundColor: theme.fill,
  },
  option: (isSelected: boolean) => {
    const option = {
      flex: 1,
      minHeight: size.tab,
      borderRadius: OPTION_RADIUS,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    };
    if (!isSelected) {
      return option;
    }
    // 고른 칸만 바탕에서 살짝 뜬다
    return {
      ...option,
      backgroundColor: theme.inset,
      shadowColor: palette.shadow,
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.12,
      shadowRadius: 2,
      elevation: 1,
    };
  },
  label: (isSelected: boolean) => {
    let color: string = theme.muted;
    if (isSelected) {
      color = theme.strong;
    }
    return { ...typeScale.caption, fontWeight: '600' as const, textAlign: 'center' as const, color };
  },
});
