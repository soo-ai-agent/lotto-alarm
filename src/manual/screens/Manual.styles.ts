import { size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const manualStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.canvas },
  scroll: { paddingBottom: space.sm },
  body: { marginTop: space.sm, paddingHorizontal: space.screen, gap: space.sm },
  /** 방식 고르기와 '이 게임 지우기' 를 한 줄에 둔다 — 줄을 따로 쓰면 번호판 마지막 줄이 화면 밖으로 밀린다 */
  gameOptions: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.md },
  pickModes: { flex: 1 },
  removeButton: { minHeight: size.touch, justifyContent: 'center' as const },
  removeLabel: { ...typeScale.caption, color: theme.muted },
  footer: { paddingTop: space.sm, paddingHorizontal: space.screen, paddingBottom: space.xl, gap: space.sm },
  hint: { ...typeScale.caption, color: theme.muted, textAlign: 'center' as const },
});
