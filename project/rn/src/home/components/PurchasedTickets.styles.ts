import { radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const purchasedTicketsStyles = (theme: Theme) => ({
  purchasedTicketsLabel: {
    ...typeScale.section,
    color: theme.ink,
    paddingHorizontal: space.xl,
    paddingTop: space.xl - 2,
    paddingBottom: space.md,
  },
  card: {
    marginHorizontal: space.lg,
    paddingHorizontal: space.md + 2,
    paddingBottom: space.xs,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: theme.band,
    backgroundColor: theme.bg,
  },
  summary: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    paddingVertical: space.md + 2,
    borderBottomWidth: 1,
    borderBottomColor: theme.band,
  },
  summaryText: { flex: 1, gap: 2 },
  summaryMain: { ...typeScale.body, fontWeight: '700' as const, color: theme.ink },
  summaryDetail: { ...typeScale.caption, color: theme.sub },
  chevron: { ...fontSizeWithLineHeight(20), color: theme.chevron },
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
