import { space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const licensesStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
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
  chevron: { ...fontSizeWithLineHeight(fontStep.md), color: theme.chevron },
  licenseText: {
    ...typeScale.caption,
    color: theme.sub,
    backgroundColor: theme.fill,
    paddingHorizontal: space.xl,
    paddingVertical: space.lg,
  },
});
