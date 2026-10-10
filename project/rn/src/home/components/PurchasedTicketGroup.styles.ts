import { ballSize, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

/** '반자동' 같은 긴 방식 이름에서도 줄마다 공이 같은 자리에서 시작하게 하는 라벨 칸 폭 */
const LABEL_MIN_WIDTH: number = 56;

export const purchasedTicketGroupStyles = (theme: Theme) => ({
  group: { paddingVertical: space.xs },
  title: { ...typeScale.micro, fontWeight: '700' as const, color: theme.sub, paddingTop: space.sm },
  row: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm, paddingVertical: space.sm },
  label: { flexDirection: 'row' as const, alignItems: 'baseline' as const, gap: space.xs, minWidth: LABEL_MIN_WIDTH },
  gameLabel: { ...fontSizeWithLineHeight(16), fontWeight: '700' as const, color: theme.ink },
  gameMode: { ...fontSizeWithLineHeight(12.5), color: theme.sub },
  badge: { marginLeft: 'auto' as const },
  ballSize: ballSize.compact,
  ballGap: space.xs,
});
