import { ToastAndroid, Platform, Alert } from 'react-native';
import { CommonMessages } from '../enums/messages';

/**
 * 알림 단일 창구. 알림 UI 를 교체하면 이 파일만 고친다.
 * 이 앱은 조회 실패를 화면 인라인으로 처리하므로 여기서 팝업을 남발하지 않는다.
 */
export const notify = {
  info(message: string): void {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
      return;
    }
    Alert.alert(message);
  },

  /** 되돌릴 수 없는 동작만 확인을 받는다 (티켓 삭제) */
  confirm(title: string, confirmLabel: string, onConfirm: () => void): void {
    Alert.alert(title, undefined, [
      { text: CommonMessages.CANCEL, style: 'cancel' },
      { text: confirmLabel, style: 'destructive', onPress: onConfirm },
    ]);
  },
};
