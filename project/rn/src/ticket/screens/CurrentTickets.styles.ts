import { space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const currentTicketsStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  header: { paddingHorizontal: space.xl, paddingBottom: space.md },
  roundLine: { ...typeScale.section, color: theme.ink },
  drawLine: { ...typeScale.body, color: theme.sub, marginTop: 4 },
  drawCardSpacing: { marginBottom: space.sm },
  errorText: { ...typeScale.caption, color: theme.sub, paddingHorizontal: space.xl, paddingVertical: space.sm },
  scroll: { paddingBottom: 40 },
  emptyText: { ...typeScale.body, color: theme.sub, textAlign: 'center' as const, paddingTop: space.xxl * 2 },
});
