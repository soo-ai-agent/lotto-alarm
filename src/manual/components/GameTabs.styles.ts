import { size, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

/** '게임 추가' 는 안 고른 탭과 같은 높이·글자로 탭 바로 뒤에 선다 — 오른쪽 끝 파란 글자는 탭 줄과 따로 놀았다 */
export const gameTabsStyles = (theme: Theme) => ({
  addButton: { minHeight: size.tab, justifyContent: 'center' as const, paddingHorizontal: 2 },
  addLabel: { ...typeScale.body, fontWeight: '500' as const, color: theme.muted },
});
