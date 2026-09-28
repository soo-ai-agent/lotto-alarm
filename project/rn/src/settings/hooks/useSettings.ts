import { useContext } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useDrawAlert } from '../../draw/hooks/useDrawAlert';
import { AppearanceContext } from '../../common/design/appearanceContext';
import { AlertPermission } from '../../draw/enums/alert';
import { TextSize } from '../../common/enums/appearance';
import { TextSizeMessages } from '../enums/messages';
import type { StackNavigation } from '../../common/types/navigation';

export interface TextSizeOption {
  size: TextSize;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

export interface SettingsView {
  isAlertOn: boolean;
  /** 기기 설정에서 알림을 막아 둬 앱에서 켤 수 없다 */
  isAlertDenied: boolean;
  isDarkMode: boolean;
  textSizeOptions: TextSizeOption[];
  onChangeAlert: (isOn: boolean) => void;
  onChangeDarkMode: (isOn: boolean) => void;
  onOpenDeviceSettings: () => void;
  onBack: () => void;
}

export function useSettings(): SettingsView {
  const navigation = useNavigation<StackNavigation>();
  const drawAlert = useDrawAlert();
  const appearance = useContext(AppearanceContext);

  const textSizeOptions: TextSizeOption[] = [];
  for (const size of Object.values(TextSize)) {
    textSizeOptions.push({
      size,
      label: TextSizeMessages[size],
      isSelected: size === appearance.textSize,
      onSelect: () => appearance.onChangeTextSize(size),
    });
  }

  return {
    isAlertOn: drawAlert.isScheduled,
    isAlertDenied: drawAlert.permission === AlertPermission.DENIED,
    isDarkMode: appearance.isDarkMode,
    textSizeOptions,
    onChangeAlert: drawAlert.onChangeAlert,
    onChangeDarkMode: appearance.onChangeDarkMode,
    onOpenDeviceSettings: drawAlert.onOpenSettings,
    onBack: () => navigation.goBack(),
  };
}
