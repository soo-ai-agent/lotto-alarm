import { size, space, typeScale } from '../design/tokens';
import type { Theme } from '../design/tokens';

const BACK_BUTTON_SIZE: number = 48;

export const navBarStyles = (theme: Theme) => ({
  bar: {
    height: size.bar,
    paddingHorizontal: space.sm,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.xs,
  },
  backButton: {
    width: BACK_BUTTON_SIZE,
    height: BACK_BUTTON_SIZE,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  backIconSize: 24,
  backIconColor: theme.strong,
  title: { ...typeScale.headline, flexShrink: 1, color: theme.strong },
});
