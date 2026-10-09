import { palette, radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const historyRoundRowStyles = (theme: Theme) => ({
  row: (hasTicket: boolean) => {
    let paddingHorizontal: number = space.xl;
    let marginHorizontal: number = 0;
    let marginVertical: number = 0;
    let borderRadius: number = 0;
    let backgroundColor: string = 'transparent';
    if (hasTicket) {
      paddingHorizontal = space.md + 2;
      marginHorizontal = space.xl - space.md - 2;
      marginVertical = space.xs;
      borderRadius = radius.md;
      backgroundColor = theme.fill;
    }
    return {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.md,
      paddingHorizontal,
      paddingVertical: space.lg - 1,
      marginHorizontal,
      marginVertical,
      borderRadius,
      backgroundColor,
    };
  },
  rowMain: { flex: 1 },
  round: { ...fontSizeWithLineHeight(18), fontWeight: '600' as const, color: theme.ink },
  meta: { ...typeScale.caption, color: theme.sub, marginTop: 2 },
  summary: (isHighlighted: boolean, hasPrize: boolean) => {
    let fontWeight: '700' | '400' = '400';
    if (hasPrize) {
      fontWeight = '700';
    }
    return {
      ...fontSizeWithLineHeight(17),
      fontWeight,
      color: summaryColor(theme, isHighlighted, hasPrize),
    };
  },
  chevron: { ...fontSizeWithLineHeight(18), color: theme.chevron },
});

/** 1·2등만 강조색, 그 밖의 당첨은 진하게, 낙첨·추첨 대기는 흐리게 */
function summaryColor(theme: Theme, isHighlighted: boolean, hasPrize: boolean): string {
  if (isHighlighted) {
    return palette.highlight;
  }
  if (hasPrize) {
    return theme.ink;
  }
  return theme.sub;
}
