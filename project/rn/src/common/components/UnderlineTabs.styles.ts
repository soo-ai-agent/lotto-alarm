import { size, space, typeScale } from '../design/tokens';
import type { Theme } from '../design/tokens';

const UNDERLINE_WIDTH: number = 2;
const DIVIDER_WIDTH: number = 1;

export const underlineTabsStyles = (theme: Theme) => ({
  tabs: {
    flexDirection: 'row' as const,
    // 글자를 키워 한 줄에 안 들어가면 다음 줄로 넘긴다
    flexWrap: 'wrap' as const,
    columnGap: space.lg,
    borderBottomWidth: DIVIDER_WIDTH,
    borderBottomColor: theme.line,
  },
  tab: (isSelected: boolean) => {
    let borderBottomColor: string = 'transparent';
    if (isSelected) {
      borderBottomColor = theme.strong;
    }
    return {
      minHeight: size.tab,
      justifyContent: 'center' as const,
      paddingHorizontal: 2,
      borderBottomWidth: UNDERLINE_WIDTH,
      borderBottomColor,
      // 고른 탭의 밑줄이 탭 줄 아래 선을 덮는다
      marginBottom: -DIVIDER_WIDTH,
    };
  },
  label: (isSelected: boolean) => {
    if (isSelected) {
      return { ...typeScale.body, fontWeight: '700' as const, color: theme.strong };
    }
    return { ...typeScale.body, fontWeight: '500' as const, color: theme.muted };
  },
});
