import { space, fontSizeWithLineHeight } from '../design/tokens';
import type { Theme } from '../design/tokens';

const BACK_BUTTON_SIZE: number = 32;

export const navBarStyles = (theme: Theme) => ({
  bar: { height: 48, flexDirection: 'row' as const, alignItems: 'center' as const, paddingHorizontal: space.md },
  backButton: {
    width: BACK_BUTTON_SIZE,
    height: BACK_BUTTON_SIZE,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  backLabel: { ...fontSizeWithLineHeight(27), color: theme.ink },
  title: {
    flex: 1,
    textAlign: 'center' as const,
    ...fontSizeWithLineHeight(19.5),
    fontWeight: '700' as const,
    color: theme.ink,
    marginRight: BACK_BUTTON_SIZE,
  },
});
