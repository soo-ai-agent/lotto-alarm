import { radius, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';
import { SHEET_OVERLAY, sheetPaddingBottom } from '../../common/components/BottomSheet.styles';

export const roundSelectSheetStyles = (theme: Theme) => ({
  overlay: { flex: 1, backgroundColor: SHEET_OVERLAY, justifyContent: 'flex-end' as const },
  backdrop: { flex: 1 },
  sheet: (bottomInset: number) => ({
    maxHeight: '75%' as const,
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
    paddingHorizontal: space.xl,
    paddingTop: space.md,
    paddingBottom: space.xs,
  },
});
