import { palette, radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const roundRowStyles = (theme: Theme) => ({
  row: (hasTicket: boolean, isSelected: boolean) => {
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
    let borderColor: string = 'transparent';
    if (isSelected) {
      borderColor = palette.brand;
    }
    return {
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.md,
      borderWidth: 1,
      borderColor,
      paddingHorizontal,
      paddingVertical: space.lg - 1,
      marginHorizontal,
      marginVertical,
      borderRadius,
      backgroundColor,
    };
  },
  rowMain: { flex: 1 },
  round: (isSelected: boolean) => {
    let color: string = theme.ink;
    if (isSelected) {
      color = palette.brand;
    }
    return { ...fontSizeWithLineHeight(fontStep.md), fontWeight: '600' as const, color };
  },
  meta: { ...typeScale.caption, color: theme.sub, marginTop: 2 },
  // 1·2등만 강조색, 그 밖의 당첨은 진하게, 낙첨·추첨 대기는 흐리게
  summary: (isHighlighted: boolean, hasPrize: boolean) => {
    let fontWeight: '700' | '400' = '400';
    let color: string = theme.sub;
    if (hasPrize) {
      fontWeight = '700';
      color = theme.ink;
    }
    if (isHighlighted) {
      color = palette.highlight;
    }
    return { ...typeScale.caption, flexShrink: 1, textAlign: 'right' as const, fontWeight, color };
  },
});
