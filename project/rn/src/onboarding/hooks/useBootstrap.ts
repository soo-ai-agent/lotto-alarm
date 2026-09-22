import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { isOnboardingRequired } from '../services/onboardingService';
import { Route } from '../../common/enums/routes';

/** 스플래시 유지 → 첫 실행 판정 → 온보딩 또는 홈으로 보낸다 */
export function useBootstrap(): { isChecking: boolean } {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  const bootstrap = useCallback(async (): Promise<void> => {
    const required = await isOnboardingRequired();
    setIsChecking(false);
    await SplashScreen.hideAsync();
    router.replace(required ? Route.ONBOARDING : Route.HOME);
  }, [router]);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  return { isChecking };
}
