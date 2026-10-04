import { useContext } from 'react';
import { AppearanceContext } from './appearanceContext';
import { scaleText } from './scaleText';
import { darkTheme, lightTheme, textScale, type Theme } from './tokens';

export function useStyles<T>(createStyles: (theme: Theme) => T): T {
  const { isDarkMode, textSize } = useContext(AppearanceContext);
  const theme = isDarkMode ? darkTheme : lightTheme;
  return scaleText(createStyles(theme), textScale[textSize]);
}
