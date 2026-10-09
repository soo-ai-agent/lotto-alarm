import { ToastAndroid, Platform, Alert } from 'react-native';

export const notify = {
  info(message: string): void {
    if (Platform.OS === 'android') {
      ToastAndroid.show(message, ToastAndroid.SHORT);
      return;
    }
    Alert.alert(message);
  },
};
