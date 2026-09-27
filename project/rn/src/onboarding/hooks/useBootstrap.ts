import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import { isOnboardingRequired } from '../services/onboardingService';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';

/** 스플래시 애니메이션이 보이도록 판정이 빨라도 이 시간은 유지한다 */
const MINIMUM_SPLASH_MS = 1200;

export function useBootstrap(): { isChecking: boolean } {
  const navigation = useNavigation<StackNavigation>();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    let isActive = true;
    void (async () => {
      const shownAt = Date.now();
      const required = await isOnboardingRequired();
      await SplashScreen.hideAsync();
      const shownMs = Date.now() - shownAt;
      if (shownMs < MINIMUM_SPLASH_MS) {
        await new Promise((resolve) => setTimeout(resolve, MINIMUM_SPLASH_MS - shownMs));
      }
      if (isActive) {
        setIsChecking(false);
        navigation.replace(required ? Route.ONBOARDING : Route.HOME);
      }
    })();
    return () => {
      isActive = false;
    };
  }, [navigation]);

  return { isChecking };
}
