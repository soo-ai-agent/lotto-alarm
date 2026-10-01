import { radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const ticketGameListStyles = (theme: Theme) => ({
  gameHeader: {
    flexDirection: 'row' as const,
    alignItems: 'baseline' as const,
    justifyContent: 'space-between' as const,
    marginBottom: 9,
  },
  gameLabel: { fontSize: 18, fontWeight: '700' as const, color: theme.ink },
  gameLabelBox: { flexDirection: 'row' as const, alignItems: 'baseline' as const, gap: space.sm },
  gameList: { paddingHorizontal: space.xl },
  gameMode: { fontSize: 14, color: theme.sub },
  gameRow: (isJudged: boolean, hasPrize: boolean) => ({
    paddingVertical: space.md + 2,
    marginVertical: isJudged ? space.xs + 2 : 0,
    paddingHorizontal: isJudged ? space.md : 0,
    marginHorizontal: isJudged ? -space.md : 0,
    borderRadius: isJudged ? radius.md : 0,
    backgroundColor: !isJudged ? 'transparent' : hasPrize ? theme.band : theme.fill,
  }),
  ticketBlock: { paddingTop: space.sm },
  ticketDivider: { height: 1, backgroundColor: theme.band, marginHorizontal: space.xl, marginTop: space.md },
  ticketHeader: { ...typeScale.caption, color: theme.sub, paddingTop: space.sm },
});
