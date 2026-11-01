import { palette, radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const devToolsStyles = (theme: Theme) => ({
  section: { paddingHorizontal: space.xl, paddingVertical: space.lg, gap: space.md },
  sectionTitle: { ...typeScale.caption, fontWeight: '600' as const, color: theme.sub },
  pillRow: { flexDirection: 'row' as const, gap: space.sm },
  pill: {
    paddingHorizontal: space.md,
    paddingVertical: space.sm,
    borderRadius: radius.pill,
    backgroundColor: palette.brand,
  },
  pillLabel: { ...typeScale.caption, fontWeight: '600' as const, color: palette.onBrand },
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.md,
  },
  rowText: { flex: 1 },
  rowTitle: { ...typeScale.body, fontWeight: '600' as const, color: theme.ink },
  rowBody: { ...typeScale.caption, color: theme.sub, marginTop: 2 },
  chevron: { ...fontSizeWithLineHeight(fontStep.md), color: theme.chevron },
});
