import { palette, radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const onboardingStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  header: { height: 48, alignItems: 'flex-end' as const, justifyContent: 'center' as const, paddingHorizontal: space.xl },
  skip: { fontSize: 16, fontWeight: '600' as const, color: theme.sub },
  content: { flex: 1, paddingHorizontal: space.xl, paddingTop: space.xl },
  stepLabel: { ...typeScale.label, color: palette.brand, marginBottom: space.sm },
  title: { ...typeScale.headline, color: theme.ink },
  body: { fontSize: 17, lineHeight: 27, color: theme.sub, marginTop: space.md },
  dotRow: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'center' as const, gap: 6, paddingBottom: space.lg + 2 },
  dot: (isActive: boolean) => ({
    width: isActive ? 18 : 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: isActive ? palette.brand : theme.chevron,
  }),
  ctaWrap: { paddingHorizontal: space.lg + 4, paddingBottom: space.xxl - 2 },
  cta: { alignItems: 'center' as const, justifyContent: 'center' as const, backgroundColor: palette.brand, paddingVertical: space.lg, borderRadius: radius.lg },
  ctaLabel: { fontSize: 19.5, fontWeight: '700' as const, color: palette.onBrand },
});
