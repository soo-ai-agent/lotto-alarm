import { ballSize, palette, radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

/** '반자동' 같은 긴 방식 이름에서도 줄마다 공이 같은 자리에서 시작하게 하는 라벨 칸 폭 */
const LABEL_MIN_WIDTH: number = 40;
/** 머리줄 삭제 글자가 작아도 누르는 영역은 44pt 가까이 */
const DELETE_HIT_SLOP: number = 10;

export const homeTicketCardStyles = (theme: Theme) => ({
  card: (isUnderTabs: boolean) => {
    let borderTopLeftRadius: number = radius.lg;
    if (isUnderTabs) {
      borderTopLeftRadius = 0;
    }
    return {
      marginHorizontal: space.lg,
      paddingHorizontal: space.sm + 2,
      paddingBottom: space.xs,
      borderRadius: radius.lg,
      borderTopLeftRadius,
      borderWidth: 1,
      borderColor: theme.paperBorder,
      backgroundColor: theme.paper,
    };
  },
  header: (isStacked: boolean) => ({
    flexWrap: isStacked ? 'wrap' as const : 'nowrap' as const,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.sm,
    paddingVertical: space.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.band,
  }),
  meta: (isStacked: boolean) => ({ ...typeScale.caption, flexGrow: 1, flexShrink: 1,
    flexBasis: isStacked ? '100%' as const : 0, color: theme.sub }),
  gameCount: { marginLeft: 'auto' as const, ...typeScale.caption, fontWeight: '700' as const, color: theme.sub },
  deleteButton: {
    paddingHorizontal: space.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: palette.dangerSoft,
  },
  deleteHitSlop: DELETE_HIT_SLOP,
  deleteLabel: { ...typeScale.caption, fontWeight: '700' as const, color: palette.danger },
  row: (isStacked: boolean) => ({ flexDirection: 'row' as const, flexWrap: 'wrap' as const,
    alignItems: 'center' as const, gap: space.sm, paddingVertical: isStacked ? space.md : space.sm }),
  numbers: (isStacked: boolean) => ({
    flexBasis: isStacked ? '100%' as const : 'auto' as const,
    flexShrink: 1,
  }),
  // 작은 화면·큰 글자에서는 게임 정보와 결과를 윗줄에, 번호를 아랫줄에 둔다
  label: (isStacked: boolean) => ({ minWidth: LABEL_MIN_WIDTH,
    flexDirection: isStacked ? 'row' as const : 'column' as const,
    alignItems: 'center' as const, gap: isStacked ? space.sm : 0 }),
  gameLabel: { ...fontSizeWithLineHeight(fontStep.sm), fontWeight: '700' as const, color: theme.ink },
  gameMode: { ...fontSizeWithLineHeight(fontStep.xs), color: theme.sub },
  stackedBadge: { marginLeft: 'auto' as const },
  badge: { marginLeft: 'auto' as const },
  ballSize: (scale: number) => ballSize.compact * scale,
  ballGap: 3,
});
