import { radius, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const ticketTabsStyles = (theme: Theme) => ({
  // 탭 줄을 카드 테두리 위로 1pt 겹쳐 올린다 — 고른 탭의 바탕이 카드 윗선을 가려 둘이 한 장으로 이어진다
  bar: { flexGrow: 0, marginTop: space.md, marginBottom: -1, zIndex: 1 },
  barContent: { gap: space.xs, paddingHorizontal: space.lg },
  tab: (isSelected: boolean) => {
    let backgroundColor: string = theme.band;
    let borderColor: string = theme.band;
    if (isSelected) {
      backgroundColor = theme.paper;
      borderColor = theme.paperBorder;
    }
    return {
      paddingHorizontal: space.lg,
      paddingVertical: space.sm + 1,
      borderWidth: 1,
      borderBottomWidth: 0,
      borderColor,
      borderTopLeftRadius: radius.sm,
      borderTopRightRadius: radius.sm,
      backgroundColor,
    };
  },
  label: (isSelected: boolean) => {
    let color: string = theme.sub;
    if (isSelected) {
      color = theme.ink;
    }
    return {
      ...typeScale.caption,
      fontWeight: '700' as const,
      color,
    };
  },
});
