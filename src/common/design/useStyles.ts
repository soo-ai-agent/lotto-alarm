import { useContext } from 'react';
import { ViewSettingsContext } from './viewSettingsContext';
import { darkTheme, lightTheme, type Theme } from './tokens';

export function useStyles<T>(createStyles: (theme: Theme) => T): T {
  const { isDarkMode } = useContext(ViewSettingsContext);
  let theme: Theme = lightTheme;
  if (isDarkMode) {
    theme = darkTheme;
  }
  return createStyles(theme);
}
