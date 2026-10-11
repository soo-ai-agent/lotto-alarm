import { useContext } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDrawAlert } from '../../alert/hooks/useDrawAlert';
import type { DrawAlertView } from '../../alert/hooks/useDrawAlert';
import { useDevTools } from './useDevTools';
import type { DevToolsView } from './useDevTools';
import { ViewSettingsContext } from '../../common/design/viewSettingsContext';
import type { ViewSettings } from '../../common/design/viewSettingsContext';
import { AlertPermission } from '../../alert/enums/alert';
import { TextSize } from '../../common/enums/viewSettings';
import { TextSizeMessages } from '../enums/messages';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';

export interface TextSizeOption {
  size: TextSize;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

export interface SettingsView {
  isAlertOn: boolean;
  isAlertDenied: boolean;
  isDarkMode: boolean;
  textSizeOptions: TextSizeOption[];
  isDevBuild: boolean;
  devTools: DevToolsView;
  onChangeAlert: (isOn: boolean) => void;
  onChangeDarkMode: (isOn: boolean) => void;
  onOpenDeviceSettings: () => void;
  onOpenLicenses: () => void;
  onBack: () => void;
}

export function useSettings(): SettingsView {
  const navigation: StackNavigation = useNavigation();
  const drawAlert: DrawAlertView = useDrawAlert();
  const viewSettings: ViewSettings = useContext(ViewSettingsContext);
  const devTools: DevToolsView = useDevTools();

  const textSizeOptions: TextSizeOption[] = [];
  for (const size of Object.values(TextSize)) {
    textSizeOptions.push({
      size,
      label: TextSizeMessages[size],
      isSelected: size === viewSettings.textSize,
      onSelect: () => viewSettings.onChangeTextSize(size),
    });
  }

  return {
    isAlertOn: drawAlert.isScheduled,
    isAlertDenied: drawAlert.permission === AlertPermission.DENIED,
    isDarkMode: viewSettings.isDarkMode,
    textSizeOptions,
    isDevBuild: __DEV__,
    devTools,
    onChangeAlert: drawAlert.onChangeAlert,
    onChangeDarkMode: viewSettings.onChangeDarkMode,
    onOpenDeviceSettings: drawAlert.onOpenSettings,
    onOpenLicenses: () => navigation.navigate(Route.LICENSES),
    onBack: () => navigation.goBack(),
  };
}
