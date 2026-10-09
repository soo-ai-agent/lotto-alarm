import { palette, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const manualRoundHeaderStyles = (theme: Theme) => ({
  header: { paddingHorizontal: space.xl, paddingTop: space.sm },
  headline: { ...typeScale.headline, color: theme.ink },
  roundButton: {
    flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.xs, alignSelf: 'flex-start' as const,
  },
  roundChevron: { ...fontSizeWithLineHeight(typeScale.headline.fontSize), color: palette.brand },
  subline: { ...fontSizeWithLineHeight(17), color: theme.sub, marginTop: space.sm },
});
