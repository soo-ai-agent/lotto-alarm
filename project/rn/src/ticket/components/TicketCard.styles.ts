import { ballSize, radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const ticketCardStyles = (theme: Theme) => ({
  card: {
    marginHorizontal: space.lg,
    marginTop: space.md,
    paddingHorizontal: space.lg,
    paddingTop: space.md,
    paddingBottom: space.xs,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: theme.band,
    backgroundColor: theme.bg,
  },
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.sm,
    paddingBottom: space.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.band,
  },
  order: { ...typeScale.caption, fontWeight: '700' as const, color: theme.ink },
  meta: { ...typeScale.caption, flex: 1, color: theme.sub },
  gameCount: { ...typeScale.caption, fontWeight: '700' as const, color: theme.sub },
  game: (isFirst: boolean) => {
    let borderTopWidth: number = 1;
    if (isFirst) {
      borderTopWidth = 0;
    }
    return {
      paddingVertical: space.md,
      borderTopWidth,
      borderTopColor: theme.band,
    };
  },
  gameHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.sm,
    marginBottom: space.sm + 2,
  },
  gameLabel: { ...fontSizeWithLineHeight(18), fontWeight: '700' as const, color: theme.ink },
  gameMode: { ...typeScale.caption, flex: 1, color: theme.sub },
  matchLabel: { ...typeScale.caption, color: theme.sub },
  ballSize: ballSize.row,
  ballGap: 6,
});
