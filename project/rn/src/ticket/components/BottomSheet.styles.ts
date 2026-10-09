import { space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const SHEET_OVERLAY = 'rgba(0,0,0,.45)';

export const bottomSheetStyles = (theme: Theme) => ({
  overlay: { flex: 1, backgroundColor: SHEET_OVERLAY, justifyContent: 'flex-end' as const },
  sheet: {
    backgroundColor: theme.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: space.xl,
    paddingBottom: 40,
  },
  title: { ...fontSizeWithLineHeight(24), fontWeight: '700' as const, letterSpacing: -0.4, color: theme.ink },
  body: { ...fontSizeWithLineHeight(16), color: theme.sub, marginTop: 6, marginBottom: space.xl - 4 },
});
