import { useCallback, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import { isOnboardingRequired } from '../services/onboardingService';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';

/** 스플래시 유지 → 첫 실행 판정 → 온보딩 또는 홈으로 보낸다 */
export function useBootstrap(): { isChecking: boolean } {
  const navigation = useNavigation<StackNavigation>();
  const [isChecking, setIsChecking] = useState(true);

  const bootstrap = useCallback(async (): Promise<void> => {
    const required = await isOnboardingRequired();
    setIsChecking(false);
    await SplashScreen.hideAsync();
    navigation.replace(required ? Route.ONBOARDING : Route.HOME);
  }, [navigation]);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  return { isChecking };
}
