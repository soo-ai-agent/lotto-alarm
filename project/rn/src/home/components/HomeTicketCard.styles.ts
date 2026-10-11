import { ballSize, palette, radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';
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
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.sm,
    paddingVertical: space.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.band,
  },
  meta: { ...typeScale.caption, flex: 1, color: theme.sub },
  gameCount: { ...typeScale.caption, fontWeight: '700' as const, color: theme.sub },
  deleteButton: {
    paddingHorizontal: space.sm + 2,
    paddingVertical: 3,
    borderRadius: radius.pill,
    backgroundColor: palette.dangerSoft,
  },
  deleteHitSlop: DELETE_HIT_SLOP,
  deleteLabel: { ...typeScale.caption, fontWeight: '700' as const, color: palette.danger },
  row: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 6, paddingVertical: space.sm },
  // 방식(자동·반자동)을 라벨 아래로 내려 쌓는다 — 옆으로 두면 글자 '크게' 에서 공 줄이 카드를 넘는다
  label: { minWidth: LABEL_MIN_WIDTH, alignItems: 'center' as const },
  gameLabel: { ...fontSizeWithLineHeight(16), fontWeight: '700' as const, color: theme.ink },
  gameMode: { ...fontSizeWithLineHeight(12), color: theme.sub },
  badge: { marginLeft: 'auto' as const },
  ballSize: (scale: number) => ballSize.compact * scale,
  ballGap: 3,
});
