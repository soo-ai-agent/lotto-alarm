import { useCallback, useState } from 'react';
import { Linking } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { disableDrawAlert, enableDrawAlert, isDrawAlertScheduled } from '../services/drawAlertService';
import { AlertPermission } from '../enums/alert';

export interface DrawAlertView {
  /** 주간 알림이 예약돼 있는가 — OS 의 예약 자체가 켬/끔 상태다 */
  isScheduled: boolean;
  onChangeAlert: (isOn: boolean) => void;
}

/** 설정 화면의 추첨 결과 알림 스위치 */
export function useDrawAlert(): DrawAlertView {
  const [isScheduled, setIsScheduled] = useState(false);

  // 휴대폰 설정에 다녀오면 예약이 달라졌을 수 있어 화면에 돌아올 때마다 다시 읽는다
  useFocusEffect(
    useCallback(() => {
      let isActive: boolean = true;
      void isDrawAlertScheduled().then((scheduled) => {
        if (isActive) {
          setIsScheduled(scheduled);
        }
      });
      return () => {
        isActive = false;
      };
    }, []),
  );

  const turnOn = async (): Promise<void> => {
    const permission: AlertPermission = await enableDrawAlert();
    setIsScheduled(permission === AlertPermission.GRANTED);
    // 휴대폰에서 알림을 막아 두었으면 앱에서는 켤 수 없다 — 스위치는 꺼진 채 두고 설정을 연다
    if (permission === AlertPermission.DENIED) {
      void Linking.openSettings();
    }
  };

  const turnOff = async (): Promise<void> => {
    await disableDrawAlert();
    setIsScheduled(false);
  };

  return {
    isScheduled,
    onChangeAlert: (isOn: boolean) => {
      if (isOn) {
        void turnOn();
      } else {
        void turnOff();
      }
    },
  };
}
