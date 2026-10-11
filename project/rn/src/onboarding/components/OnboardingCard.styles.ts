import { radius, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const onboardingCardStyles = (theme: Theme) => ({
  // 캡처를 옅은 판 위에 올려 둔다 — 캡처의 흰 바탕과 화면 바탕이 섞여 경계가 흐려지지 않게
  shotMat: { marginTop: space.xl, padding: space.sm, borderRadius: radius.lg, backgroundColor: theme.fill },
  shotFrame: (aspectRatio: number) => ({ aspectRatio, borderRadius: radius.md, overflow: 'hidden' as const }),
  shot: { width: '100%' as const, height: '100%' as const },
});
