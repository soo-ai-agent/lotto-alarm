import { size, space } from '../../common/design/tokens';
import { ticketCardWidth } from '../lib/ticketCarouselLayout';
import type { Theme } from '../../common/design/tokens';

export const ticketCarouselStyles = (theme: Theme) => ({
  /** 마지막 장도 왼쪽 여백에 맞춰 멈추도록 오른쪽을 비워 둔다. 칸마다 키가 달라도 제 높이로 위에 붙는다 */
  pages: (isSingle: boolean) => {
    let paddingRight: number = size.ticketGap + size.ticketPeek;
    if (isSingle) {
      paddingRight = space.screen;
    }
    return { alignItems: 'flex-start' as const, paddingLeft: space.screen, paddingRight, gap: size.ticketGap };
  },
  page: (windowWidth: number, isSingle: boolean) => {
    if (isSingle) {
      return { width: windowWidth - space.screen * 2 };
    }
    return { width: ticketCardWidth(windowWidth) };
  },
  dots: { flexDirection: 'row' as const, justifyContent: 'center' as const, gap: size.dot, paddingTop: space.md },
  dot: (isCurrent: boolean) => {
    if (isCurrent) {
      return { width: size.dotCurrent, height: size.dot, borderRadius: size.dot / 2, backgroundColor: theme.primary };
    }
    return { width: size.dot, height: size.dot, borderRadius: size.dot / 2, backgroundColor: theme.outline };
  },
});
