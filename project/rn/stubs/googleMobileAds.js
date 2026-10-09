/**
 * AdMob 은 네이티브 모듈이라 Expo Go 와 웹에서 동작하지 않는다. 지면 자리만 그린다.
 * 이 파일은 EXPO_GO=1 (Expo Go 실행) 또는 EXPO_E2E=1 (웹 캡처) 일 때만
 * metro.config.js 가 끼워 넣는다. 실제 빌드에는 진짜 SDK 가 들어간다.
 */
const React = require('react');
const { Text, View } = require('react-native');

const BannerAdSize = { LARGE_ANCHORED_ADAPTIVE_BANNER: 'LARGE_ANCHORED_ADAPTIVE_BANNER' };
const AdEventType = { LOADED: 'loaded', CLOSED: 'closed' };
const TestIds = { ADAPTIVE_BANNER: 'test-banner', INTERSTITIAL: 'test-interstitial' };

function BannerAd() {
  return React.createElement(
    View,
    { style: { height: 50, alignItems: 'center', justifyContent: 'center', gap: 2 } },
    React.createElement(
      Text,
      { style: { fontSize: 9, fontWeight: '600', color: '#B0B8C1', letterSpacing: 0.6 } },
      'AdMob · 320×50 배너',
    ),
    React.createElement(Text, { style: { fontSize: 11, color: '#8B95A1' } }, '광고 영역'),
  );
}

const InterstitialAd = {
  createForAdRequest: () => ({
    addAdEventListener: () => {},
    load: () => {},
    show: () => {},
  }),
};

module.exports = { BannerAd, BannerAdSize, AdEventType, TestIds, InterstitialAd };
