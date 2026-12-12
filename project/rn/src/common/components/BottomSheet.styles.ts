import { palette, radius, space } from '../design/tokens';
import type { ViewStyle } from 'react-native';
import type { Theme } from '../design/tokens';

const SHEET_PADDING_BOTTOM: number = 28;
const TALL_SHEET_HEIGHT = '80%';

/** Android 시트(Modal)는 아래 시스템 바 밑까지 그려진다 — 여백이 바 높이보다 작으면 내용이 바에 가린다 */
export function sheetPaddingBottom(padding: number, bottomInset: number): number {
  return Math.max(padding, bottomInset + space.md);
}

export const bottomSheetStyles = (theme: Theme) => ({
  overlay: { flex: 1, backgroundColor: palette.scrim, justifyContent: 'flex-end' as const },
  backdrop: { flex: 1 },
  sheet: (isTall: boolean, bottomInset: number): ViewStyle => {
    const sheet: ViewStyle = {
      backgroundColor: theme.surface,
      borderTopLeftRadius: radius.sheet,
      borderTopRightRadius: radius.sheet,
      paddingTop: space.sm,
      paddingHorizontal: space.screen,
      paddingBottom: sheetPaddingBottom(SHEET_PADDING_BOTTOM, bottomInset),
      gap: space.lg,
      shadowColor: palette.shadow,
      shadowOffset: { width: 0, height: -4 },
      shadowOpacity: 0.12,
      shadowRadius: 24,
      elevation: 16,
    };
    if (isTall) {
      return { ...sheet, height: TALL_SHEET_HEIGHT };
    }
    return sheet;
  },
  grabber: { alignSelf: 'center' as const, width: 36, height: 4, borderRadius: 2, backgroundColor: theme.outline },
});
