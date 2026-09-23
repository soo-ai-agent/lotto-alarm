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

export function showInterstitialIfReady(): void {
  const now = Date.now();
  if (!loaded || now - lastShownAt < AD_POLICY.minInterstitialIntervalMs) {
    return;
  }
  lastShownAt = now;
  interstitial?.show();
}
