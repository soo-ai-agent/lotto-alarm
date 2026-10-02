import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { AppearanceContext } from '../../common/design/appearanceContext';
import { useAppearance } from '../hooks/useAppearance';

interface AppearanceProviderProps {
  children: React.ReactNode;
}

export function AppearanceProvider({ children }: AppearanceProviderProps): React.ReactElement {
  const appearance = useAppearance();
  return (
    <AppearanceContext.Provider value={appearance}>
      <StatusBar style={appearance.isDarkMode ? 'light' : 'dark'} />
      {children}
    </AppearanceContext.Provider>
  );
}
