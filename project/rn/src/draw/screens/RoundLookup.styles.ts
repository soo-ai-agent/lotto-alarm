import { palette, space, ballSize, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const roundLookupStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  navBar: { height: 48, flexDirection: 'row' as const, alignItems: 'center' as const, paddingHorizontal: space.md },
  backButton: { width: 32, height: 32, alignItems: 'center' as const, justifyContent: 'center' as const },
  backLabel: { fontSize: 27, color: theme.ink },
  navTitle: { flex: 1, textAlign: 'center' as const, fontSize: 19.5, fontWeight: '700' as const, color: theme.ink, marginRight: 32 },
  guide: { ...typeScale.body, color: theme.sub, paddingHorizontal: space.xl, paddingBottom: space.md },
  scroll: { paddingBottom: 40 },
  row: (isOpen: boolean) => ({
    paddingHorizontal: space.xl,
    paddingVertical: space.lg,
    backgroundColor: isOpen ? theme.fill : theme.bg,
  }),
  rowHead: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.md },
  round: { fontSize: 20, fontWeight: '700' as const, color: theme.ink },
  dateLine: { flex: 1, ...typeScale.body, color: theme.sub },
  chevron: (isOpen: boolean) => ({ fontSize: 20, color: theme.sub, transform: [{ rotate: isOpen ? '90deg' : '0deg' }] }),
  divider: { height: 1, backgroundColor: theme.band, marginHorizontal: space.xl },
  body: { paddingTop: space.lg },
  ballRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 4, marginHorizontal: -space.sm },
  statusText: { ...typeScale.body, color: theme.sub },
  errorText: { ...typeScale.body, color: palette.highlight },
  ballSize: ballSize.detail,
  bonusMark: { color: theme.sub, fontSize: 17 },
});
