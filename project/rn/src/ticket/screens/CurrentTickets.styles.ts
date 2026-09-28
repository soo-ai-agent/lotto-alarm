import { ballSize, radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const currentTicketsStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  navBar: { height: 48, flexDirection: 'row' as const, alignItems: 'center' as const, paddingHorizontal: space.md },
  backButton: { width: 32, height: 32, alignItems: 'center' as const, justifyContent: 'center' as const },
  backLabel: { fontSize: 27, color: theme.ink },
  navTitle: { flex: 1, textAlign: 'center' as const, fontSize: 19.5, fontWeight: '700' as const, color: theme.ink, marginRight: 32 },
  header: { paddingHorizontal: space.xl, paddingBottom: space.md },
  roundLine: { ...typeScale.section, color: theme.ink },
  drawLine: { ...typeScale.body, color: theme.sub, marginTop: 4 },
  drawCard: {
    marginHorizontal: space.lg,
    marginBottom: space.sm,
    padding: space.md,
    backgroundColor: theme.fill,
    borderRadius: radius.lg,
  },
  drawCardLabel: { fontSize: 14.5, fontWeight: '600' as const, color: theme.sub, marginBottom: space.md },
  drawBallRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 3 },
  bonusMark: { color: theme.chevron, fontSize: 17 },
  drawBallSize: ballSize.hero,
  errorText: { ...typeScale.caption, color: theme.sub, paddingHorizontal: space.xl, paddingVertical: space.sm },
  scroll: { paddingBottom: 40 },
  emptyText: { ...typeScale.body, color: theme.sub, textAlign: 'center' as const, paddingTop: space.xxl * 2 },
});
