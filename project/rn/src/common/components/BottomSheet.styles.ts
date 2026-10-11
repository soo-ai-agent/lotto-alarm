import { space, fontSizeWithLineHeight } from '../design/tokens';
import type { Theme } from '../design/tokens';

export const SHEET_OVERLAY = 'rgba(0,0,0,.45)';

/** Android 시트(Modal)는 아래 시스템 바 밑까지 그려진다 — 여백이 바 높이보다 작으면 내용이 바에 가린다 */
export function sheetPaddingBottom(padding: number, bottomInset: number): number {
  return Math.max(padding, bottomInset + space.md);
}

export const bottomSheetStyles = (theme: Theme) => ({
  overlay: { flex: 1, backgroundColor: SHEET_OVERLAY, justifyContent: 'flex-end' as const },
  sheet: (bottomInset: number) => ({
    backgroundColor: theme.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: space.xl,
    paddingBottom: sheetPaddingBottom(40, bottomInset),
  }),
  title: { ...fontSizeWithLineHeight(24), fontWeight: '700' as const, letterSpacing: -0.4, color: theme.ink },
  body: { ...fontSizeWithLineHeight(16), color: theme.sub, marginTop: 6, marginBottom: space.xl - 4 },
});
