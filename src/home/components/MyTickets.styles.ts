import { palette, radius, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const WON_BADGE_RADIUS: number = 6;

export const myTicketsStyles = (theme: Theme) => ({
  header: {
    paddingTop: space.xl,
    paddingHorizontal: space.screen,
    paddingBottom: space.sm,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.sm,
  },
  title: { ...typeScale.headline, color: theme.strong },
  wonBadge: {
    paddingHorizontal: space.sm,
    paddingVertical: space.xxs,
    borderRadius: WON_BADGE_RADIUS,
    backgroundColor: palette.win,
  },
  wonLabel: { ...typeScale.caption, fontWeight: '700' as const, color: palette.onWin },
  empty: {
    marginTop: space.md,
    marginHorizontal: space.screen,
    paddingVertical: space.lg + space.md,
    paddingHorizontal: space.lg,
    borderRadius: radius.card,
    backgroundColor: theme.well,
    alignItems: 'center' as const,
    gap: space.xs,
  },
  emptyTitle: { ...typeScale.headline, color: theme.strong, textAlign: 'center' as const },
  emptyBody: { ...typeScale.body, color: theme.muted, textAlign: 'center' as const },
});
