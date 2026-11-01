import { palette, radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const manualRoundHeaderStyles = (theme: Theme) => ({
  header: { paddingHorizontal: space.xl, paddingTop: space.sm },
  headline: { ...typeScale.headline, color: theme.ink },
  // 홈의 회차 버튼과 같은 알약 — 누르면 회차를 바꿀 수 있다는 것이 보이게
  roundButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    alignSelf: 'flex-start' as const,
    gap: space.xs,
    marginBottom: space.md,
    paddingHorizontal: space.md,
    paddingVertical: space.sm - 2,
    borderRadius: radius.pill,
    backgroundColor: theme.band,
  },
  roundLabel: { ...fontSizeWithLineHeight(fontStep.lg), fontWeight: '700' as const, color: palette.brand },
  roundChevron: { ...fontSizeWithLineHeight(fontStep.md), color: palette.brand },
  subline: { ...fontSizeWithLineHeight(fontStep.md), color: theme.sub, marginTop: space.sm },
});
