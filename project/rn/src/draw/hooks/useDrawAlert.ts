import { useCallback, useEffect, useState } from 'react';
import { Linking } from 'react-native';
import {
  enableDrawAlert,
  isDrawAlertScheduled,
  loadAlertPermission,
} from '../services/drawAlertService';
import { AlertPermission } from '../enums/alert';

export interface DrawAlertView {
  permission: AlertPermission;
  /** 허용됐고 주간 예약까지 걸려 있다 */
  isScheduled: boolean;
  /** 아직 묻지 않았을 때만 요청 카드를 띄운다 */
  isRequestVisible: boolean;
  onAllow: () => void;
  onDismiss: () => void;
  onOpenSettings: () => void;
}

export function useDrawAlert(): DrawAlertView {
  const [permission, setPermission] = useState<AlertPermission>(AlertPermission.UNDETERMINED);
  const [isScheduled, setIsScheduled] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    let isActive = true;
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
  }, []);

  const allow = useCallback(async (): Promise<void> => {
    const result = await enableDrawAlert();
    setPermission(result);
    setIsScheduled(result === AlertPermission.GRANTED);
  }, []);

  return {
    permission,
    isScheduled,
    isRequestVisible: permission === AlertPermission.UNDETERMINED && !isDismissed,
    onAllow: () => void allow(),
    onDismiss: () => setIsDismissed(true),
    onOpenSettings: () => void Linking.openSettings(),
  };
}
