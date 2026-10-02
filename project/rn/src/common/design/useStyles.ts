import { useContext } from 'react';
import { AppearanceContext } from './appearanceContext';
import { scaleText } from './scaleText';
import { textScale, type Theme } from './tokens';
import { useTheme } from './useTheme';

export function useStyles<T>(createStyles: (theme: Theme) => T): T {
  const theme = useTheme();
  const { textSize } = useContext(AppearanceContext);
  return scaleText(createStyles(theme), textScale[textSize]);
}
