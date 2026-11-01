import { palette, radius, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';
import { SHEET_OVERLAY, sheetPaddingBottom } from '../../common/components/BottomSheet.styles';

export const roundPickerSheetStyles = (theme: Theme) => ({
  overlay: { flex: 1, backgroundColor: SHEET_OVERLAY, justifyContent: 'flex-end' as const },
  backdrop: { flex: 1 },
  sheet: (bottomInset: number) => ({
    maxHeight: '70%' as const,
    backgroundColor: theme.bg,
    borderTopLeftRadius: radius.lg + 8,
    borderTopRightRadius: radius.lg + 8,
    paddingTop: space.xl,
    paddingBottom: sheetPaddingBottom(space.xxl, bottomInset),
  }),
  title: { ...typeScale.section, color: theme.ink, paddingHorizontal: space.xl, paddingBottom: space.sm },
  sectionTitle: {
    ...typeScale.caption,
    fontWeight: '700' as const,
    color: theme.sub,
    backgroundColor: theme.bg,
    paddingHorizontal: space.xl,
    paddingTop: space.md,
    paddingBottom: space.xs,
  },
  row: (isSelected: boolean) => {
    let backgroundColor: string = 'transparent';
    if (isSelected) {
      backgroundColor = theme.fill;
    }
    return {
      flexDirection: 'row' as const,
      flexWrap: 'wrap' as const,
      gap: space.sm,
      alignItems: 'center' as const,
      justifyContent: 'space-between' as const,
      paddingHorizontal: space.xl,
      paddingVertical: space.md + 2,
      backgroundColor,
    };
  },
  roundLabel: (isSelected: boolean) => {
    let color: string = theme.ink;
    if (isSelected) {
      color = palette.brand;
    }
    return {
      ...typeScale.body,
      fontWeight: '600' as const,
      color,
    };
  },
  drawDate: { ...typeScale.caption, color: theme.sub },
});
