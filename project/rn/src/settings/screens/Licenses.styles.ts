import { size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const licensesStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.canvas },
  list: { paddingHorizontal: space.screen, paddingBottom: space.xl },
  item: { borderBottomWidth: 1, borderBottomColor: theme.line },
  row: {
    minHeight: size.button,
    paddingVertical: space.sm,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.md,
  },
  name: { ...typeScale.body, flexShrink: 1, color: theme.strong },
  license: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.xs },
  licenseName: { ...typeScale.caption, color: theme.muted },
  toggleIconSize: 20,
  toggleIconColor: theme.muted,
  detail: { paddingBottom: space.lg, gap: space.sm },
  detailText: { ...typeScale.caption, color: theme.muted },
});
