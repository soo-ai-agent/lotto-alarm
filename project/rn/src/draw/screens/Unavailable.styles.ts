import { palette, radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const unavailableStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  content: {
    flexGrow: 1,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingHorizontal: space.xl,
    paddingVertical: space.xl,
  },
  title: {
    ...fontSizeWithLineHeight(fontStep.xl),
    fontWeight: '700' as const,
    letterSpacing: -0.2,
    color: theme.ink,
    marginBottom: space.sm + 2,
    textAlign: 'center' as const,
  },
  description: {
    ...typeScale.body,
    color: theme.sub,
    marginBottom: 26,
    textAlign: 'center' as const,
  },
  actions: { width: '100%' as const, gap: space.sm + 2 },
  retryButton: {
    alignItems: 'center' as const,
    backgroundColor: palette.brand,
    paddingVertical: space.lg - 1,
    borderRadius: radius.md,
  },
  retryLabel: { ...fontSizeWithLineHeight(fontStep.md), fontWeight: '700' as const, color: palette.onBrand },
  secondaryButton: { alignItems: 'center' as const, paddingVertical: space.sm + 2 },
  secondaryLabel: { ...fontSizeWithLineHeight(fontStep.sm), fontWeight: '600' as const, color: theme.sub },
  caption: { ...typeScale.caption, color: theme.sub, marginTop: 22, textAlign: 'center' as const },
});
