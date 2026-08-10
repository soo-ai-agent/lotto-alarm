import AsyncStorage from '@react-native-async-storage/async-storage';

const ONBOARDING_KEY = 'lotto-log/onboarding-done/v1';

export async function readOnboardingDone(): Promise<boolean> {
  return (await AsyncStorage.getItem(ONBOARDING_KEY)) === 'true';
}

export function writeOnboardingDone(): Promise<void> {
  return AsyncStorage.setItem(ONBOARDING_KEY, 'true');
}
