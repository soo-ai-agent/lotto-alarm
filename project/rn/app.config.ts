import { load } from '@expo/env';
import type { ConfigContext, ExpoConfig } from 'expo/config';

const REQUIRED_ENV_NAMES: string[] = [
  'ADMOB_ANDROID_APP_ID', 'ADMOB_IOS_APP_ID',
  'EXPO_PUBLIC_ADMOB_ANDROID_BANNER_ID', 'EXPO_PUBLIC_ADMOB_ANDROID_INTERSTITIAL_ID',
  'EXPO_PUBLIC_ADMOB_IOS_BANNER_ID', 'EXPO_PUBLIC_ADMOB_IOS_INTERSTITIAL_ID'
];

export default function appConfig({ config, projectRoot }: ConfigContext): Partial<ExpoConfig> {
  load(projectRoot, { silent: true });

  const missingNames: string[] = [];
  for (const name of REQUIRED_ENV_NAMES) {
    if (!process.env[name]) {
      missingNames.push(name);
    }
  }
  if (missingNames.length > 0) {
    throw new Error(`환경변수 없음: ${missingNames.join(', ')} — .env.example 을 .env 로 복사해 채운다`);
  }

  const plugins: ExpoConfig['plugins'] = [...(config.plugins ?? []), ['react-native-google-mobile-ads', {
    androidAppId: process.env.ADMOB_ANDROID_APP_ID, androidSdk: 'classic', iosAppId: process.env.ADMOB_IOS_APP_ID
  }]];
  return { ...config, plugins };
}
