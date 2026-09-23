import { AdEventType, InterstitialAd } from 'react-native-google-mobile-ads';
import { AD_POLICY, adUnits } from './adConfig';

let interstitial: InterstitialAd | null = null;
let loaded = false;
let lastShownAt = 0;

export function preloadInterstitial(): void {
  if (interstitial) {
    return;
  }
  interstitial = InterstitialAd.createForAdRequest(adUnits.interstitial, { requestNonPersonalizedAdsOnly: true });
  interstitial.addAdEventListener(AdEventType.LOADED, () => { loaded = true; });
  interstitial.addAdEventListener(AdEventType.CLOSED, () => {
    loaded = false;
    interstitial?.load();
  });
  interstitial.load();
}

/** 티켓 저장 직후에만 호출한다. 결과 공개 화면에서는 호출 금지. */
export function showInterstitialIfReady(): void {
  const now = Date.now();
  if (!loaded || now - lastShownAt < AD_POLICY.minInterstitialIntervalMs) {
    return;
  }
  lastShownAt = now;
  interstitial?.show();
}
