/**
 * AdMob 은 웹에서 동작하지 않는다. E2E 캡처에서는 지면 자리만 그린다.
 * 이 파일은 EXPO_E2E=1 일 때만 metro.config.js 가 끼워 넣는다.
 */
const React = require('react');
const { Text, View } = require('react-native');

const BannerAdSize = { ANCHORED_ADAPTIVE_BANNER: 'ANCHORED_ADAPTIVE_BANNER' };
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
