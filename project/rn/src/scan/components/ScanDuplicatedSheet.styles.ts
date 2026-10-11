import { radius, space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const scanDuplicatedSheetStyles = (theme: Theme) => ({
  openExistingButton: {
    alignItems: 'center' as const,
    backgroundColor: theme.ink,
    paddingVertical: space.lg - 2,
    borderRadius: radius.md,
  },
  openExistingLabel: { color: theme.bg, ...fontSizeWithLineHeight(17.5), fontWeight: '700' as const },
  closeButton: { alignItems: 'center' as const, paddingVertical: space.md },
  closeLabel: { color: theme.sub, ...fontSizeWithLineHeight(16), fontWeight: '600' as const },
});
