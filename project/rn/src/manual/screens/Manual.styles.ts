import { palette, radius, space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const manualStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  scroll: { paddingBottom: 100 },
  band: { height: 10, backgroundColor: theme.band, marginTop: space.lg },
  ctaWrap: { paddingHorizontal: 20, paddingBottom: 30 },
  cta: (isEnabled: boolean) => {
    let backgroundColor: string = theme.band;
    if (isEnabled) {
      backgroundColor = palette.brand;
    }
    return {
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      paddingVertical: space.lg,
      borderRadius: radius.lg,
      backgroundColor,
    };
  },
  ctaLabel: (isEnabled: boolean) => {
    let color: string = theme.sub;
    if (isEnabled) {
      color = palette.onBrand;
    }
    return {
      ...fontSizeWithLineHeight(19.5),
      fontWeight: '700' as const,
      color,
    };
  },
});
