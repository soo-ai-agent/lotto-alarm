import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';

/** 광고는 홈 맨 아래 배너 하나뿐이다 */
interface AdUnitIds {
  banner: string;
}

const TEST_AD_UNITS: AdUnitIds = { banner: TestIds.ADAPTIVE_BANNER };
const IOS_AD_UNITS: AdUnitIds = { banner: process.env.EXPO_PUBLIC_ADMOB_IOS_BANNER_ID };
const ANDROID_AD_UNITS: AdUnitIds = { banner: process.env.EXPO_PUBLIC_ADMOB_ANDROID_BANNER_ID };

function selectAdUnits(): AdUnitIds {
  if (__DEV__) {
    return TEST_AD_UNITS;
  }
  if (Platform.OS === 'ios') {
    return IOS_AD_UNITS;
  }
  if (Platform.OS === 'android') {
    return ANDROID_AD_UNITS;
  }
  return { banner: '' };
}

export const adUnits: AdUnitIds = selectAdUnits();
