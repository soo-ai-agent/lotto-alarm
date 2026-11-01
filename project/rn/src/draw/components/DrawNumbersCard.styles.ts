import { ballSize, radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const drawNumbersCardStyles = (theme: Theme) => ({
  card: {
    marginHorizontal: space.lg,
    padding: space.md,
    backgroundColor: theme.fill,
    borderRadius: radius.lg,
  },
  label: { ...fontSizeWithLineHeight(fontStep.sm), fontWeight: '600' as const, color: theme.sub, marginBottom: space.md },
  ballRow: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, alignItems: 'center' as const, gap: space.xs },
  bonusGroup: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.xs },
  bonusMark: { color: theme.chevron, ...fontSizeWithLineHeight(fontStep.md) },
  ballSize: ballSize.row,
  ballGap: space.xs / 2,
});
