import { radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const purchasedTicketsStyles = (theme: Theme) => ({
  purchasedTicketsHeader: {
    flexDirection: 'row' as const,
    alignItems: 'baseline' as const,
    gap: space.sm,
    paddingHorizontal: space.xl,
    paddingTop: space.xl - 2,
  },
  purchasedTicketsLabel: { ...typeScale.section, color: theme.ink },
  ticketCount: { ...typeScale.caption, color: theme.sub },
  moreGamesButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: space.xs,
    marginHorizontal: space.xl,
    marginTop: space.md,
    paddingVertical: space.md + 2,
    borderRadius: radius.md,
    backgroundColor: theme.band,
  },
  moreGamesLabel: { ...typeScale.body, fontWeight: '700' as const, color: theme.secondaryInk },
  moreGamesChevron: { ...fontSizeWithLineHeight(18), color: theme.sub },
});
