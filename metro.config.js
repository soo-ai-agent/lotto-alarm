const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const ADS_STUB = path.resolve(__dirname, 'stubs/googleMobileAds.js');
const SQLITE_STUB = path.resolve(__dirname, 'stubs/sqlite.js');

/**
 * 실행 환경에 없는 모듈을 대역으로 바꾼다. 실제 빌드(둘 다 없음)에는 아무 영향이 없다.
 * - EXPO_E2E=1 : 웹 렌더링 E2E — 하드웨어에 묶인 셋 + 웹에 없는 expo-sqlite·expo-notifications
 * - EXPO_GO=1  : Expo Go 실행 — Expo Go 에 없는 광고 SDK 만 (카메라·햅틱은 진짜로 돈다)
 */
const stubs = process.env.EXPO_E2E === '1'
  ? {
      'react-native-google-mobile-ads': ADS_STUB,
      'expo-sqlite': SQLITE_STUB,
      'expo-haptics': path.resolve(__dirname, 'e2e/stubs/haptics.js'),
      'expo-camera': path.resolve(__dirname, 'e2e/stubs/camera.js'),
      'expo-notifications': path.resolve(__dirname, 'e2e/stubs/notifications.js'),
    }
  : process.env.EXPO_GO === '1'
    ? { 'react-native-google-mobile-ads': ADS_STUB }
    : null;

if (stubs !== null) {
  config.resolver.resolveRequest = (context, moduleName, platform) => {
    const stub = stubs[moduleName];
    if (stub !== undefined) return { type: 'sourceFile', filePath: stub };
    return context.resolveRequest(context, moduleName, platform);
  };
}

module.exports = config;
