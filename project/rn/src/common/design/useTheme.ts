import { useContext } from 'react';
import { AppearanceContext } from './appearanceContext';
import { darkTheme, lightTheme, type Theme } from './tokens';

export function useTheme(): Theme {
  return useContext(AppearanceContext).isDarkMode ? darkTheme : lightTheme;
}
