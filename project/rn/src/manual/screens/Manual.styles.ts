import { interaction, palette, radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const manualStyles = (theme: Theme) => ({
  pressed: { opacity: interaction.pressedOpacity },
  screen: { flex: 1, backgroundColor: theme.bg },
  scroll: { paddingBottom: space.xl },
  band: { height: 10, backgroundColor: theme.band, marginTop: space.lg },
  ctaWrap: { paddingHorizontal: space.xl, paddingTop: space.md, paddingBottom: space.xl },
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
      ...fontSizeWithLineHeight(fontStep.lg),
      fontWeight: '700' as const,
      color,
    };
  },
});
