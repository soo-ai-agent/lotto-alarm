import { radius, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const scanDuplicatedSheetStyles = (theme: Theme) => ({
  sheetPrimary: {
    alignItems: 'center' as const,
    backgroundColor: theme.ink,
    paddingVertical: space.lg - 2,
    borderRadius: radius.md,
  },
  sheetPrimaryLabel: { color: theme.bg, fontSize: 17.5, fontWeight: '700' as const },
  sheetSecondary: { alignItems: 'center' as const, paddingVertical: space.md },
  sheetSecondaryLabel: { color: theme.sub, fontSize: 16, fontWeight: '600' as const },
});
