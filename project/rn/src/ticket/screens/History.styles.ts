import { space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const historyStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  scroll: { paddingBottom: 40 },
  sectionTitle: {
    ...typeScale.label,
    color: theme.sub,
    paddingHorizontal: space.xl,
    paddingTop: space.lg,
    paddingBottom: space.xs,
  },
  emptyBox: { flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const, paddingBottom: 80 },
  emptyText: { ...fontSizeWithLineHeight(17), color: theme.sub },
});
