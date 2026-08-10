import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';

/**
 * 광고 단위 ID는 여기 한 곳에서만 정의한다.
 * 개발 빌드에서는 항상 테스트 ID를 쓴다 — 실 광고 클릭은 계정 정지 사유.
 */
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

/** 낙첨 판정 직후에는 광고를 띄우지 않는다 (기획 톤 유지) */
export const AD_POLICY = {
  bannerScreens: ['home', 'history', 'ticket'] as const,
  interstitialTrigger: 'ticket-saved' as const,
  minInterstitialIntervalMs: 6 * 60 * 60 * 1000,
};
