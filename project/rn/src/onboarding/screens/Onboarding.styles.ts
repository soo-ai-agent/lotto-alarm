import { size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

/** 온보딩만 좌우를 화면 여백(20)보다 넓게 띄운다 */
const PAGE_PADDING: number = 28;

export const onboardingStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.canvas },
  header: {
    height: size.bar,
    paddingHorizontal: space.sm,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'flex-end' as const,
  },
  skipButton: { minHeight: size.touch, paddingHorizontal: space.md, justifyContent: 'center' as const },
  skipLabel: { ...typeScale.body, fontWeight: '600' as const, color: theme.muted },
  pager: { flex: 1 },
  page: (pageWidth: number) => ({ width: pageWidth, paddingHorizontal: PAGE_PADDING, gap: PAGE_PADDING }),
  texts: { gap: space.sm },
  title: { ...typeScale.title, color: theme.strong },
  body: { ...typeScale.body, color: theme.muted },
  dots: { flexDirection: 'row' as const, gap: size.dot, paddingHorizontal: PAGE_PADDING, paddingBottom: space.screen },
  dot: (isCurrent: boolean) => {
    if (isCurrent) {
      return { width: size.dotCurrent, height: size.dot, borderRadius: size.dot / 2, backgroundColor: theme.primary };
    }
    return { width: size.dot, height: size.dot, borderRadius: size.dot / 2, backgroundColor: theme.outline };
  },
  cta: { paddingHorizontal: space.screen, paddingBottom: space.xxl },
});
