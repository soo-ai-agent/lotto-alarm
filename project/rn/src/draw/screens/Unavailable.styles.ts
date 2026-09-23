import { palette, radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const ICON_SIZE = 64;

export const unavailableStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  navBar: { height: 48, flexDirection: 'row' as const, alignItems: 'center' as const, paddingHorizontal: space.md },
  backButton: { width: 32, height: 32, alignItems: 'center' as const, justifyContent: 'center' as const },
  backLabel: { fontSize: 24, color: theme.ink },
  content: {
    flex: 1,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingHorizontal: 36,
    marginTop: -40,
  },
  icon: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: ICON_SIZE / 2,
    backgroundColor: theme.fill,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    marginBottom: 22,
  },
  iconBar: { width: 22, height: 2, borderRadius: 1, backgroundColor: theme.chevron },
  title: {
    fontSize: 20.5,
    fontWeight: '700' as const,
    letterSpacing: -0.2,
    color: theme.ink,
    marginBottom: space.sm + 2,
    textAlign: 'center' as const,
  },
  description: {
    fontSize: 14.5,
    lineHeight: 24,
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
  retryLabel: { fontSize: 16, fontWeight: '700' as const, color: palette.onBrand },
  secondaryButton: { alignItems: 'center' as const, paddingVertical: space.sm + 2 },
  secondaryLabel: { fontSize: 14.5, fontWeight: '600' as const, color: theme.sub },
  caption: { ...typeScale.caption, color: theme.faint, marginTop: 22, textAlign: 'center' as const },
});
