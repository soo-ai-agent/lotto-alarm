import * as Notifications from 'expo-notifications';
import { preloadInterstitial } from '../../ads/interstitial';

// 앱 시작 1회 준비 — App.tsx 의 부수효과 import 로 실행된다.
preloadInterstitial();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});
