import { palette, radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const homeHeroStyles = (theme: Theme) => ({
  hero: { paddingHorizontal: space.xl, paddingTop: space.xl + 4 },
  currentHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    marginBottom: space.sm,
  },
  currentHeaderLeft: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  currentLabel: { ...typeScale.label, color: palette.brand },
  statusChip: { ...fontSizeWithLineHeight(14), fontWeight: '600' as const, color: theme.sub },
  historyChip: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 2,
    backgroundColor: theme.band,
    paddingHorizontal: space.sm + 2,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  historyChipLabel: { ...fontSizeWithLineHeight(15), fontWeight: '600' as const, color: theme.sub },
  chevron: { color: theme.chevron, ...fontSizeWithLineHeight(17) },
  headline: { ...typeScale.headline, color: theme.ink },
  sublineRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  subline: { ...fontSizeWithLineHeight(17), color: theme.sub, marginTop: space.sm },
});
