import { space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const CHECK_SIZE: number = 48;

export const alertAskStyles = (theme: Theme) => ({
  message: { alignItems: 'center' as const, gap: space.sm, paddingVertical: space.sm },
  check: {
    width: CHECK_SIZE,
    height: CHECK_SIZE,
    borderRadius: CHECK_SIZE / 2,
    backgroundColor: theme.tint,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  checkIconSize: 24,
  checkIconColor: theme.primary,
  title: { ...typeScale.title, color: theme.strong, textAlign: 'center' as const },
  body: { ...typeScale.body, color: theme.muted, textAlign: 'center' as const },
  actions: { gap: space.sm },
});
