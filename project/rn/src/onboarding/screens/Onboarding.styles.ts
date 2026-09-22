import { palette, radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const onboardingStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  header: { height: 48, alignItems: 'flex-end' as const, justifyContent: 'center' as const, paddingHorizontal: space.xl },
  skip: { fontSize: 13.5, fontWeight: '600' as const, color: theme.sub },
  content: { flex: 1, paddingHorizontal: space.xl, paddingTop: space.xl },
  stepLabel: { ...typeScale.label, color: palette.brand, marginBottom: space.sm },
  title: { ...typeScale.headline, color: theme.ink },
  body: { fontSize: 14, lineHeight: 22, color: theme.sub, marginTop: space.md },
  card: { marginTop: space.xxl, padding: space.lg + 4, backgroundColor: theme.fill, borderRadius: radius.lg },
  cardRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm + 2, marginBottom: space.md + 2 },
  cardLabel: { width: 34, fontSize: 13, fontWeight: '700' as const, color: theme.ink },
  cardMode: { fontSize: 10, fontWeight: '400' as const, color: theme.sub },
  cardCaptionRow: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const },
  cardCaption: { ...typeScale.caption, color: theme.sub },
  cardResult: { fontSize: 12.5, fontWeight: '700' as const, color: theme.ink },
  pointList: { gap: space.md },
  pointRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm + 2 },
  pointDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: theme.chevron },
  pointText: { fontSize: 13.5, lineHeight: 20, color: theme.secondaryInk },
  dotRow: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'center' as const, gap: 6, paddingBottom: space.lg + 2 },
  dot: (isActive: boolean) => ({
    width: isActive ? 18 : 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: isActive ? palette.brand : theme.chevron,
  }),
  ctaWrap: { paddingHorizontal: space.lg + 4, paddingBottom: space.xxl - 2 },
  cta: { alignItems: 'center' as const, justifyContent: 'center' as const, backgroundColor: palette.brand, paddingVertical: space.lg, borderRadius: radius.lg },
  ctaLabel: { fontSize: 16, fontWeight: '700' as const, color: palette.onBrand },
});
