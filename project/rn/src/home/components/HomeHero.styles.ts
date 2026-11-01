import { palette, radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const homeHeroStyles = (theme: Theme) => ({
  hero: { paddingHorizontal: space.xl, paddingTop: space.xl + 4 },
  // 회차 고르기 버튼 — 글자와 ▾ 를 한 알약에 담아 누를 수 있는 것임을 보인다
  roundSelect: {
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
  roundSelectLabel: { ...fontSizeWithLineHeight(fontStep.lg), fontWeight: '700' as const, color: palette.brand },
  roundSelectArrow: { ...fontSizeWithLineHeight(fontStep.md), color: palette.brand },
  // 라벨 · 일시 · 결론 3단 — 결론은 남은 시간이든 문장이든 같은 크기라 경우가 바뀌어도 화면이 튀지 않는다
  label: { ...fontSizeWithLineHeight(fontStep.xs), fontWeight: '700' as const, color: theme.sub },
  date: { ...fontSizeWithLineHeight(fontStep.sm), color: theme.secondaryInk, marginTop: 2 },
  headline: (isUrgent: boolean) => {
    let color: string = theme.ink;
    if (isUrgent) {
      color = palette.urgent;
    }
    return {
      ...fontSizeWithLineHeight(fontStep.xxl),
      fontWeight: '800' as const,
      letterSpacing: -0.6,
      fontVariant: ['tabular-nums' as const],
      color,
      marginTop: space.sm,
    };
  },
  // 당첨 금액 줄이 화면 폭을 넘으면 줄을 더 늘리지 않고 글자를 줄여 금액이 한 줄에 남게 한다
  headlineMaxLines: 2,
  headlineMinimumFontScale: 0.7,
  sublineRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  subline: { flexShrink: 1, ...fontSizeWithLineHeight(fontStep.xs), color: theme.sub, marginTop: space.xs },
});
