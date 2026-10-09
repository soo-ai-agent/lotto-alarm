import { ballSize, radius, space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const drawNumbersCardStyles = (theme: Theme) => ({
  card: {
    marginHorizontal: space.lg,
    padding: space.md,
    backgroundColor: theme.fill,
    borderRadius: radius.lg,
  },
  label: { ...fontSizeWithLineHeight(14.5), fontWeight: '600' as const, color: theme.sub, marginBottom: space.md },
  ballRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 3 },
  bonusMark: { color: theme.chevron, ...fontSizeWithLineHeight(17) },
  ballSize: ballSize.hero,
  ballGap: 3,
});
