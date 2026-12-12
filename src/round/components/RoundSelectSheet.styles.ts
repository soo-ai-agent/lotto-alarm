import { size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

/** 닫기 그림(24)이 누르는 영역(44) 가운데에 있어 오른쪽으로 10 들어가 보인다 — 그만큼 당겨 화면 여백에 맞춘다 */
const CLOSE_ICON_INSET: number = 10;

export const roundSelectSheetStyles = (theme: Theme) => ({
  header: { flexDirection: 'row' as const, alignItems: 'center' as const, justifyContent: 'space-between' as const },
  title: { ...typeScale.title, color: theme.strong },
  closeButton: {
    width: size.touch,
    height: size.touch,
    marginRight: -CLOSE_ICON_INSET,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  closeIconSize: 24,
  closeIconColor: theme.strong,
  // 시트는 덩어리 사이를 16 씩 띄운다 — 제목·탭·목록은 한 묶음이라 그 간격을 되돌린다
  filter: { marginTop: -space.sm },
  list: { flex: 1, marginTop: -space.lg },
});
