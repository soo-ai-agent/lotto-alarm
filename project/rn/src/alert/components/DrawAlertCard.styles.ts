import { palette, radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const drawAlertCardStyles = (theme: Theme) => ({
  card: {
    marginHorizontal: space.xl,
    marginTop: space.lg,
    padding: space.lg,
    borderRadius: radius.md,
    backgroundColor: theme.fill,
  },
  title: { ...typeScale.section, color: theme.ink },
  body: { ...typeScale.caption, color: theme.sub, marginTop: space.xs, lineHeight: 20 },
  actions: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, justifyContent: 'flex-end' as const, gap: space.sm, marginTop: space.md },
  laterButton: { paddingHorizontal: space.md, paddingVertical: space.sm, borderRadius: radius.sm },
  laterLabel: { ...typeScale.caption, fontWeight: '600' as const, color: theme.sub },
  allowButton: {
    paddingHorizontal: space.lg,
    paddingVertical: space.sm,
    borderRadius: radius.sm,
    backgroundColor: palette.brand,
  },
  allowLabel: { ...typeScale.caption, fontWeight: '700' as const, color: palette.onBrand },
  deniedRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    marginHorizontal: space.xl,
    marginTop: space.lg,
    paddingHorizontal: space.md,
    paddingVertical: space.sm + 1,
    borderRadius: radius.sm,
    backgroundColor: theme.fill,
  },
  deniedText: { flex: 1, ...typeScale.caption, color: theme.sub },
  chevron: { ...fontSizeWithLineHeight(fontStep.md), color: theme.chevron },
});
