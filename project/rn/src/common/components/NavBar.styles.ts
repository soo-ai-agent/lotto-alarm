import { interaction, space, fontSizeWithLineHeight, fontStep } from '../design/tokens';
import type { Theme } from '../design/tokens';

const BACK_BUTTON_SIZE: number = interaction.minTarget;

export const navBarStyles = (theme: Theme) => ({
  pressed: { opacity: interaction.pressedOpacity },
  bar: { minHeight: 48, flexDirection: 'row' as const, alignItems: 'center' as const, paddingHorizontal: space.md },
  backButton: {
    width: BACK_BUTTON_SIZE,
    height: BACK_BUTTON_SIZE,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  backLabel: { ...fontSizeWithLineHeight(fontStep.xl), color: theme.ink },
  title: {
    flex: 1,
    textAlign: 'center' as const,
    ...fontSizeWithLineHeight(fontStep.lg),
    fontWeight: '700' as const,
    color: theme.ink,
    marginRight: BACK_BUTTON_SIZE,
  },
});
