import { radius, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const onboardingCardStyles = (theme: Theme) => ({
  pointDot: { width: 4, height: 4, borderRadius: 2, backgroundColor: theme.chevron },
  pointCard: {
    marginTop: space.xxl,
    padding: space.lg + 4,
    gap: space.md,
    backgroundColor: theme.fill,
    borderRadius: radius.lg,
  },
  pointRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm + 2 },
  pointText: { fontSize: 16, lineHeight: 24, color: theme.secondaryInk },
  shot: { width: '100%' as const, height: '100%' as const },
  shotFrame: (aspectRatio: number) => ({
    marginTop: space.xl,
    aspectRatio,
    borderRadius: radius.lg,
    overflow: 'hidden' as const,
    borderWidth: 1,
    borderColor: theme.band,
  }),
});
