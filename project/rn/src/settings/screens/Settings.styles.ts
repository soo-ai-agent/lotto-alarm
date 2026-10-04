import { radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const settingsStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  navBar: { height: 48, flexDirection: 'row' as const, alignItems: 'center' as const, paddingHorizontal: space.md },
  backButton: { width: 32, height: 32, alignItems: 'center' as const, justifyContent: 'center' as const },
  backLabel: { fontSize: 27, color: theme.ink },
  navTitle: { flex: 1, textAlign: 'center' as const, fontSize: 19.5, fontWeight: '700' as const, color: theme.ink, marginRight: 32 },
  scroll: { paddingBottom: 40 },
  licenseRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    paddingHorizontal: space.xl,
    paddingVertical: space.lg,
  },
  licenseTitle: { ...typeScale.body, fontWeight: '600' as const, color: theme.ink },
  deniedRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    marginHorizontal: space.xl,
    marginBottom: space.md,
    paddingHorizontal: space.md,
    paddingVertical: space.sm + 1,
    borderRadius: radius.sm,
    backgroundColor: theme.fill,
  },
  deniedText: { ...typeScale.caption, color: theme.sub },
  chevron: { fontSize: 17, color: theme.chevron },
  divider: { height: 1, marginHorizontal: space.xl, backgroundColor: theme.band },
});
