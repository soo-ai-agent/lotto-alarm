import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { ViewSettingsContext } from '../../common/design/viewSettingsContext';
import type { ViewSettings } from '../../common/design/viewSettingsContext';
import { useViewSettings } from '../hooks/useViewSettings';

interface ViewSettingsProviderProps {
  children: React.ReactNode;
}

export function ViewSettingsProvider({ children }: ViewSettingsProviderProps): React.ReactElement {
  const viewSettings: ViewSettings = useViewSettings();
  return (
    <ViewSettingsContext.Provider value={viewSettings}>
      <StatusBar style={viewSettings.isDarkMode ? 'light' : 'dark'} />
      {children}
    </ViewSettingsContext.Provider>
  );
}
