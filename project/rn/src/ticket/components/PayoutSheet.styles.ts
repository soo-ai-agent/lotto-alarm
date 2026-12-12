import { space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const ROW_MIN_HEIGHT: number = 52;

export const payoutSheetStyles = (theme: Theme) => ({
  title: { ...typeScale.title, color: theme.strong },
  table: { borderTopWidth: 1, borderTopColor: theme.line },
  row: {
    minHeight: ROW_MIN_HEIGHT,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.line,
  },
  label: { ...typeScale.body, color: theme.muted },
  value: {
    ...typeScale.body, fontWeight: '700' as const, flexShrink: 1, textAlign: 'right' as const, color: theme.strong,
  },
  notice: { ...typeScale.caption, color: theme.muted },
});
