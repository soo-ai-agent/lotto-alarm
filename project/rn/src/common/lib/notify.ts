import { ToastAndroid, Platform, Alert } from 'react-native';
import { CommonMessages } from '../enums/messages';

export const notify = {
  info(message: string): void {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
      return;
    }
    Alert.alert(message);
  },

  confirm(title: string, confirmLabel: string, onConfirm: () => void): void {
    Alert.alert(title, undefined, [
      { text: CommonMessages.CANCEL, style: 'cancel' },
      { text: confirmLabel, style: 'destructive', onPress: onConfirm },
    ]);
  },
};
