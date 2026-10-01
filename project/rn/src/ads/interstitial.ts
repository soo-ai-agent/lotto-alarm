import { AdEventType, InterstitialAd } from 'react-native-google-mobile-ads';
import { adUnits } from './adConfig';

/** 전면광고 최소 간격. 용지 저장 직후에만 띄우고, 결과 공개 화면에서는 띄우지 않는다 */
const MIN_INTERVAL_MS = 6 * 60 * 60 * 1000;

let interstitial: InterstitialAd | null = null;
let loaded = false;
let lastShownAt = 0;

export function preloadInterstitial(): void {
  if (interstitial) {
    return;
  }
  interstitial = InterstitialAd.createForAdRequest(adUnits.interstitial, { requestNonPersonalizedAdsOnly: true });
  interstitial.addAdEventListener(AdEventType.LOADED, () => { loaded = true; });
  interstitial.addAdEventListener(AdEventType.OPENED, () => { lastShownAt = Date.now(); });
  interstitial.addAdEventListener(AdEventType.CLOSED, () => {
    loaded = false;
    interstitial?.load();
  });
  interstitial.load();
}

export function showInterstitialIfReady(): void {
  const now = Date.now();
  if (!loaded || now - lastShownAt < MIN_INTERVAL_MS) {
    return;
  }
  interstitial?.show();
}
