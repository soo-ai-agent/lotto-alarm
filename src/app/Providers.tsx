import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ViewSettingsProvider } from '../settings/components/ViewSettingsProvider';

interface Props {
  children: React.ReactNode;
}

export function Providers({ children }: Props): React.ReactElement {
  return (
    <SafeAreaProvider>
      <ViewSettingsProvider>{children}</ViewSettingsProvider>
    </SafeAreaProvider>
  );
}
