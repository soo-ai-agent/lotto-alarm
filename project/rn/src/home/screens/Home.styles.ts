import { palette, radius, space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const homeStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  scroll: { paddingBottom: space.xl },
  scrollEmpty: { flexGrow: 1, paddingBottom: space.xl },
  ctaWrap: { paddingHorizontal: space.xl, paddingVertical: space.md },
  cta: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: palette.brand,
    paddingVertical: space.lg,
    borderRadius: radius.lg,
  },
  ctaLabel: { ...fontSizeWithLineHeight(19.5), fontWeight: '700' as const, color: palette.onBrand },
});
