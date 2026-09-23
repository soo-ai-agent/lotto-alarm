import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';

const PRODUCTION_UNITS = {
  banner: Platform.select({
    ios: 'ca-app-pub-0000000000000000/0000000001',
    android: 'ca-app-pub-0000000000000000/0000000002',
    default: '',
  }),
  interstitial: Platform.select({
    ios: 'ca-app-pub-0000000000000000/0000000003',
    android: 'ca-app-pub-0000000000000000/0000000004',
    default: '',
  }),
} as const;

export const adUnits = {
  banner: __DEV__ ? TestIds.ADAPTIVE_BANNER : PRODUCTION_UNITS.banner,
  interstitial: __DEV__ ? TestIds.INTERSTITIAL : PRODUCTION_UNITS.interstitial,
} as const;

export const AD_POLICY = {
  bannerScreens: ['home', 'history', 'ticket'] as const,
  interstitialTrigger: 'ticket-saved' as const,
  minInterstitialIntervalMs: 6 * 60 * 60 * 1000,
};
