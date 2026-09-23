import { palette, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const historyStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  navBar: { height: 48, flexDirection: 'row' as const, alignItems: 'center' as const, paddingHorizontal: space.md },
  backButton: { width: 32, height: 32, alignItems: 'center' as const, justifyContent: 'center' as const },
  backLabel: { fontSize: 27, color: theme.ink },
  navTitle: { flex: 1, textAlign: 'center' as const, fontSize: 19.5, fontWeight: '700' as const, color: theme.ink, marginRight: 32 },
  scroll: { paddingBottom: 40 },
  sectionTitle: {
    ...typeScale.label,
    color: theme.sub,
    paddingHorizontal: space.xl,
    paddingTop: space.lg,
    paddingBottom: space.xs,
  },
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.md,
    paddingHorizontal: space.xl,
    paddingVertical: space.lg - 1,
  },
  rowMain: { flex: 1 },
  round: { fontSize: 18, fontWeight: '600' as const, color: theme.ink },
  meta: { ...typeScale.caption, color: theme.sub, marginTop: 2 },
  summary: (isHighlighted: boolean, hasPrize: boolean) => ({
    fontSize: 17,
    fontWeight: hasPrize ? ('700' as const) : ('400' as const),
    color: isHighlighted ? palette.highlight : hasPrize ? theme.ink : theme.sub,
  }),
  chevron: { fontSize: 18, color: theme.chevron },
  emptyBox: { flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const, paddingBottom: 80 },
  emptyText: { fontSize: 17, color: theme.sub },
});
