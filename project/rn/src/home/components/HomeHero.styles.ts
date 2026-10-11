import { palette, radius, space, fontSizeWithLineHeight } from '../../common/design/tokens';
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
  roundSelectLabel: { ...fontSizeWithLineHeight(20), fontWeight: '700' as const, color: palette.brand },
  roundSelectArrow: { ...fontSizeWithLineHeight(17), color: palette.brand },
  // 라벨 · 일시 · 결론 3단 — 결론은 남은 시간이든 문장이든 같은 크기라 경우가 바뀌어도 화면이 튀지 않는다
  label: { ...fontSizeWithLineHeight(13), fontWeight: '700' as const, letterSpacing: 0.3, color: theme.sub },
  date: { ...fontSizeWithLineHeight(15), color: theme.secondaryInk, marginTop: 2 },
  headline: (isUrgent: boolean) => {
    let color: string = theme.ink;
    if (isUrgent) {
      color = palette.urgent;
    }
    return {
      ...fontSizeWithLineHeight(30),
      fontWeight: '800' as const,
      letterSpacing: -0.6,
      fontVariant: ['tabular-nums' as const],
      color,
      marginTop: space.sm,
    };
  },
  sublineRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  subline: { ...fontSizeWithLineHeight(14), color: theme.sub, marginTop: space.xs },
});
