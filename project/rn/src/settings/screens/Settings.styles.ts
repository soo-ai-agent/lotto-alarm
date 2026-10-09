import { radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const settingsStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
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
  chevron: { ...fontSizeWithLineHeight(17), color: theme.chevron },
  divider: { height: 1, marginHorizontal: space.xl, backgroundColor: theme.band },
});
