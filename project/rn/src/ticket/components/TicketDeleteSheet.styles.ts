import { palette, radius, space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const ticketDeleteSheetStyles = (theme: Theme) => ({
  actions: { flexDirection: 'row' as const, gap: space.sm + 2 },
  cancelButton: {
    flex: 1,
    alignItems: 'center' as const,
    backgroundColor: theme.secondaryBg,
    paddingVertical: space.lg - 1,
    borderRadius: radius.md,
  },
  cancelLabel: { color: theme.secondaryInk, ...fontSizeWithLineHeight(18), fontWeight: '700' as const },
  confirmButton: {
    flex: 1,
    alignItems: 'center' as const,
    backgroundColor: palette.highlight,
    paddingVertical: space.lg - 1,
    borderRadius: radius.md,
  },
  confirmLabel: { color: palette.onBrand, ...fontSizeWithLineHeight(18), fontWeight: '700' as const },
});
