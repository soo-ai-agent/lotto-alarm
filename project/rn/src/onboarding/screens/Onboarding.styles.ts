import { palette, radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const onboardingStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  header: {
    height: 48,
    alignItems: 'flex-end' as const,
    justifyContent: 'center' as const,
    paddingHorizontal: space.xl,
  },
  skip: { ...fontSizeWithLineHeight(fontStep.sm), fontWeight: '600' as const, color: theme.sub },
  pager: { flex: 1 },
  pageViewport: (pageWidth: number) => ({ width: pageWidth }),
  page: { width: '100%' as const, maxWidth: 560, alignSelf: 'center' as const,
    paddingHorizontal: space.xl, paddingVertical: space.xl },
  stepLabel: { ...typeScale.section, color: palette.brand, marginBottom: space.sm },
  title: { ...typeScale.headline, color: theme.ink },
  body: { ...typeScale.body, color: theme.sub, marginTop: space.md },
  dotRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: 6,
    paddingBottom: space.lg + 2,
  },
  dot: (isActive: boolean) => {
    let width: number = 6;
    let backgroundColor: string = theme.chevron;
    if (isActive) {
      width = 18;
      backgroundColor = palette.brand;
    }
    return { width, height: 6, borderRadius: 3, backgroundColor };
  },
  ctaWrap: { paddingHorizontal: space.xl, paddingBottom: space.xl },
  cta: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: palette.brand,
    paddingVertical: space.lg,
    borderRadius: radius.lg,
  },
  ctaLabel: { ...fontSizeWithLineHeight(fontStep.lg), fontWeight: '700' as const, color: palette.onBrand },
});
