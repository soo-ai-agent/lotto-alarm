import { useCallback, useState } from 'react';
import { Linking } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import {
  disableDrawAlert,
  enableDrawAlert,
  isDrawAlertScheduled,
  loadAlertPermission,
} from '../services/drawAlertService';
import { AlertPermission } from '../enums/alert';

export interface DrawAlertView {
  permission: AlertPermission;
  isScheduled: boolean;
  isRequestVisible: boolean;
  onAllow: () => void;
  onDismiss: () => void;
  onChangeAlert: (isOn: boolean) => void;
  onOpenSettings: () => void;
}

export function useDrawAlert(): DrawAlertView {
  const [permission, setPermission] = useState<AlertPermission>(AlertPermission.UNDETERMINED);
  const [isScheduled, setIsScheduled] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // 설정 화면에서 켜고 끈 결과가 홈 카드에도 맞게, 화면에 돌아올 때마다 다시 읽는다
  useFocusEffect(
    useCallback(() => {
      let isActive: boolean = true;
      void (async () => {
        const [loaded, scheduled] = await Promise.all([loadAlertPermission(), isDrawAlertScheduled()]);
        if (isActive) {
          setPermission(loaded);
          setIsScheduled(scheduled);
        }
      })();
      return () => {
        isActive = false;
      };
    }, []),
  );

  const allow = useCallback(async (): Promise<void> => {
    const result: AlertPermission = await enableDrawAlert();
    setPermission(result);
    setIsScheduled(result === AlertPermission.GRANTED);
  }, []);

  const turnOff = useCallback(async (): Promise<void> => {
    await disableDrawAlert();
    setIsScheduled(false);
  }, []);

  return {
    permission,
    isScheduled,
    isRequestVisible: permission === AlertPermission.UNDETERMINED && !isDismissed,
    onAllow: () => void allow(),
    onDismiss: () => setIsDismissed(true),
    onChangeAlert: (isOn: boolean) => {
      if (isOn) {
        void allow();
      } else {
        void turnOff();
      }
    },
    onOpenSettings: () => void Linking.openSettings(),
  };
}
