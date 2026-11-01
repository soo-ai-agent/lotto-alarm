import { radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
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
  licenseTitle: { flex: 1, ...typeScale.body, fontWeight: '600' as const, color: theme.ink },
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
  deniedText: { flex: 1, ...typeScale.caption, color: theme.sub },
  chevron: { ...fontSizeWithLineHeight(fontStep.md), color: theme.chevron },
  divider: { height: 1, marginHorizontal: space.xl, backgroundColor: theme.band },
});
