import AsyncStorage from '@react-native-async-storage/async-storage';
import { StorageKey } from '../enums/storage';

/** 온보딩 완료 표시로 저장하는 값 */
const DONE = 'true';

export async function readOnboardingDone(): Promise<boolean> {
  return (await AsyncStorage.getItem(StorageKey.ONBOARDING_DONE)) === DONE;
}

export function writeOnboardingDone(): Promise<void> {
  return AsyncStorage.setItem(StorageKey.ONBOARDING_DONE, DONE);
}
