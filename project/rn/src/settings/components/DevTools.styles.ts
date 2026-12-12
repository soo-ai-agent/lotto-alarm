import { radius, size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const devToolsStyles = (theme: Theme) => ({
  sectionTitle: {
    ...typeScale.caption, fontWeight: '600' as const, color: theme.muted, paddingTop: space.xl, paddingBottom: space.xs,
  },
  field: { paddingTop: space.sm, paddingBottom: space.md, gap: space.sm },
  pills: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm },
  pill: {
    minWidth: size.touch,
    minHeight: size.touch,
    paddingHorizontal: space.md,
    borderRadius: radius.control,
    backgroundColor: theme.fill,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  pillLabel: { ...typeScale.caption, fontWeight: '600' as const, color: theme.strong },
  row: {
    minHeight: size.button,
    paddingVertical: space.sm,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.md,
  },
  rowTexts: { flexShrink: 1, gap: space.xxs },
  label: { ...typeScale.body, color: theme.strong },
  note: { ...typeScale.caption, color: theme.muted },
  rowIconSize: 20,
  rowIconColor: theme.muted,
});
