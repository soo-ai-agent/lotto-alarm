import { space, tabularNumbers, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const ROW_MIN_HEIGHT: number = 60;

export const roundRowStyles = (theme: Theme) => ({
  row: {
    minHeight: ROW_MIN_HEIGHT,
    paddingVertical: space.sm,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.line,
  },
  texts: { flexShrink: 1, gap: 2 },
  round: (isSelected: boolean) => {
    let fontWeight: '500' | '700' = '500';
    if (isSelected) {
      fontWeight = '700';
    }
    return { ...typeScale.body, ...tabularNumbers, fontWeight, color: theme.strong };
  },
  date: { ...typeScale.caption, ...tabularNumbers, color: theme.muted },
  summary: { ...typeScale.caption, color: theme.primary },
  checkIconSize: 20,
  checkIconColor: theme.primary,
});
