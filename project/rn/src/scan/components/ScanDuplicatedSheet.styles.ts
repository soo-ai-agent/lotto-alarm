import { interaction, radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const scanDuplicatedSheetStyles = (theme: Theme) => ({
  pressed: { opacity: interaction.pressedOpacity },
  openExistingButton: {
    alignItems: 'center' as const,
    backgroundColor: theme.ink,
    paddingVertical: space.lg - 2,
    borderRadius: radius.md,
  },
  openExistingLabel: { color: theme.bg, ...fontSizeWithLineHeight(fontStep.md), fontWeight: '700' as const },
  closeButton: { alignItems: 'center' as const, paddingVertical: space.md },
  closeLabel: { color: theme.sub, ...fontSizeWithLineHeight(fontStep.sm), fontWeight: '600' as const },
});
