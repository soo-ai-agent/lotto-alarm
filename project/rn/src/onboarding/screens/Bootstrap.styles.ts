import { space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const bootstrapStyles = (theme: Theme) => ({
  screen: {
    flex: 1,
    backgroundColor: theme.bg,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: space.xl - 2,
  },
  appName: { ...typeScale.display, color: theme.ink },
  version: {
    position: 'absolute' as const,
    bottom: space.xxl + space.xl,
    ...typeScale.micro,
    color: theme.sub,
  },
});
