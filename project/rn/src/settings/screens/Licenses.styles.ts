import { space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const licensesStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  navBar: {
    height: 48,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingHorizontal: space.md,
  },
  backButton: {
    width: 32,
    height: 32,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  backLabel: { fontSize: 27, color: theme.ink },
  navTitle: {
    flex: 1,
    textAlign: 'center' as const,
    fontSize: 19.5,
    fontWeight: '700' as const,
    color: theme.ink,
    marginRight: 32,
  },
  scroll: { paddingBottom: 40 },
  intro: {
    ...typeScale.caption,
    color: theme.sub,
    paddingHorizontal: space.xl,
    paddingVertical: space.md,
  },
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.md,
    paddingHorizontal: space.xl,
    paddingVertical: space.lg,
  },
  rowText: { flex: 1 },
  name: { ...typeScale.body, fontWeight: '600' as const, color: theme.ink },
  license: { ...typeScale.caption, color: theme.sub, marginTop: 2 },
  chevron: { fontSize: 17, color: theme.chevron },
});
