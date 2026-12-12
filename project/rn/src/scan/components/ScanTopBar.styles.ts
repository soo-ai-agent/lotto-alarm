import { palette, size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const CLOSE_BUTTON_SIZE: number = 48;

export const scanTopBarStyles = (theme: Theme) => {
  const ink = (isOnCamera: boolean): string => {
    if (isOnCamera) {
      return palette.onCamera;
    }
    return theme.strong;
  };
  return {
    bar: {
      height: size.bar,
      paddingHorizontal: space.sm,
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      gap: space.xs,
    },
    closeButton: {
      width: CLOSE_BUTTON_SIZE,
      height: CLOSE_BUTTON_SIZE,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    },
    closeIconSize: 24,
    ink,
    title: (isOnCamera: boolean) => ({ ...typeScale.headline, color: ink(isOnCamera) }),
  };
};
