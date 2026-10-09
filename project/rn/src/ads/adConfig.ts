import { Platform } from 'react-native';
import { TestIds } from 'react-native-google-mobile-ads';

interface AdUnitIds {
  banner: string;
  interstitial: string;
}

const TEST_AD_UNITS: AdUnitIds = {
  banner: TestIds.ADAPTIVE_BANNER,
  interstitial: TestIds.INTERSTITIAL
};

const IOS_AD_UNITS: AdUnitIds = {
  banner: process.env.EXPO_PUBLIC_ADMOB_IOS_BANNER_ID,
  interstitial: process.env.EXPO_PUBLIC_ADMOB_IOS_INTERSTITIAL_ID
};

const ANDROID_AD_UNITS: AdUnitIds = {
  banner: process.env.EXPO_PUBLIC_ADMOB_ANDROID_BANNER_ID,
  interstitial: process.env.EXPO_PUBLIC_ADMOB_ANDROID_INTERSTITIAL_ID
};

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
  return { banner: '', interstitial: '' };
}

export const adUnits: AdUnitIds = selectAdUnits();
