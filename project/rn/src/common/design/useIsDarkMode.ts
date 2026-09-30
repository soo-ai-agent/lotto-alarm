import { useContext } from 'react';
import { AppearanceContext } from './appearanceContext';

export function useIsDarkMode(): boolean {
  return useContext(AppearanceContext).isDarkMode;
}
