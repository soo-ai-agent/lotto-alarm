const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

/**
 * E2E(웹 렌더링) 실행에서만 하드웨어에 묶인 모듈을 대역으로 바꾼다.
 * 실제 빌드(EXPO_E2E 없음)에는 아무 영향이 없다.
 */
if (process.env.EXPO_E2E === '1') {
  const stubs = {
    'react-native-google-mobile-ads': path.resolve(__dirname, 'e2e/stubs/googleMobileAds.js'),
    'expo-haptics': path.resolve(__dirname, 'e2e/stubs/haptics.js'),
    'expo-camera': path.resolve(__dirname, 'e2e/stubs/camera.js'),
  };

  config.resolver.resolveRequest = (context, moduleName, platform) => {
    const stub = stubs[moduleName];
    if (stub !== undefined) return { type: 'sourceFile', filePath: stub };
    return context.resolveRequest(context, moduleName, platform);
  };
}

module.exports = config;
