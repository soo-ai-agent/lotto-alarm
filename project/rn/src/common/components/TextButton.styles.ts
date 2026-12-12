import { size, space, typeScale } from '../design/tokens';
import type { Theme } from '../design/tokens';

export const textButtonStyles = (theme: Theme) => ({
  button: {
    minHeight: size.touch, paddingHorizontal: space.md, alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  label: { ...typeScale.body, fontWeight: '600' as const, color: theme.primary },
});
