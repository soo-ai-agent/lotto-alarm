import { AdEventType, InterstitialAd } from 'react-native-google-mobile-ads';
import { adUnits } from './adConfig';

const interstitial: InterstitialAd = InterstitialAd.createForAdRequest(adUnits.interstitial, {
  requestNonPersonalizedAdsOnly: true
});

interstitial.addAdEventListener(AdEventType.CLOSED, () => {
  interstitial.load();
});

export function preloadInterstitial(): void {
  interstitial.load();
}

export function showInterstitialIfReady(): void {
  if (!interstitial.loaded) {
    interstitial.load();
    return;
  }
  interstitial.show().catch(() => undefined);
}
