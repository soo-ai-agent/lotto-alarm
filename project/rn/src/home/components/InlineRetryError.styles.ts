import { palette, radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const inlineRetryErrorStyles = (theme: Theme) => ({
  inlineError: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    marginHorizontal: space.xl,
    marginTop: space.md,
    paddingHorizontal: space.md,
    paddingVertical: 9,
    backgroundColor: theme.fill,
    borderRadius: radius.sm - 2,
  },
  inlineErrorText: { ...typeScale.caption, color: theme.sub },
  inlineErrorAction: { ...fontSizeWithLineHeight(14.5), fontWeight: '700' as const, color: palette.highlight },
});
