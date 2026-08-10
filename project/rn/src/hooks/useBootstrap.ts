import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { isOnboardingRequired } from '../services/onboardingService';

/** 스플래시 유지 → 첫 실행 판정 → 온보딩 또는 홈으로 보낸다 */
export function useBootstrap(): { isChecking: boolean } {
  const router = useRouter();
  const [isChecking, setIsChecking] = useState(true);

  const bootstrap = useCallback(async (): Promise<void> => {
    const required = await isOnboardingRequired();
    setIsChecking(false);
    await SplashScreen.hideAsync();
    router.replace(required ? '/onboarding' : '/home');
  }, [router]);

  useEffect(() => {
    void bootstrap();
  }, [bootstrap]);

  return { isChecking };
}
