import { palette, radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const ticketDetailStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  scroll: { paddingBottom: 60 },
  header: { paddingHorizontal: space.xl, paddingTop: space.sm },
  roundLine: { ...fontSizeWithLineHeight(17), color: theme.sub, marginBottom: 6 },
  headline: { ...typeScale.headline, color: theme.ink },
  drawCardSpacing: { marginVertical: space.lg },
  deleteWrap: { alignItems: 'center' as const, marginTop: space.lg },
  deleteButton: {
    paddingHorizontal: space.xl - 4,
    paddingVertical: space.md - 1,
    backgroundColor: theme.secondaryBg,
    borderRadius: radius.sm,
  },
  deleteLabel: { ...fontSizeWithLineHeight(17), fontWeight: '600' as const, color: palette.danger },
});
