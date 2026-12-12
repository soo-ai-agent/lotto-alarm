import { space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const cameraDeniedStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.canvas },
  message: {
    flex: 1,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: space.md,
    paddingHorizontal: space.xxl,
  },
  iconSize: 48,
  iconColor: theme.muted,
  title: { ...typeScale.headline, color: theme.strong, textAlign: 'center' as const },
  body: { ...typeScale.body, color: theme.muted, textAlign: 'center' as const },
  actions: { paddingHorizontal: space.screen, paddingBottom: space.xxl, gap: space.sm },
});
