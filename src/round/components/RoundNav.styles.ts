import { radius, size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const roundNavStyles = (theme: Theme) => ({
  nav: {
    marginTop: space.xs,
    marginHorizontal: space.screen,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.sm,
  },
  stepButton: {
    width: size.touch,
    height: size.touch,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: theme.line,
    backgroundColor: theme.surface,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  stepIconSize: 24,
  /** 더 갈 회차가 없으면 꺼진 색으로 그린다 */
  stepIconColor: (isEnabled: boolean) => {
    if (isEnabled) {
      return theme.strong;
    }
    return theme.outline;
  },
  center: {
    flex: 1,
    minHeight: size.roundNav,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: space.xs,
  },
  labels: {
    flexShrink: 1,
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    justifyContent: 'center' as const,
    columnGap: 6,
  },
  // 고정폭 숫자를 쓰지 않는다 — 375pt 에서 회차와 추첨일이 한 줄에 들어가려면 그 폭(약 9pt)이 필요하다
  label: { ...typeScale.headline, color: theme.strong },
  openIconSize: 20,
  openIconColor: theme.muted,
});
