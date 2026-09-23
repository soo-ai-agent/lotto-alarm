import { useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import * as SplashScreen from 'expo-splash-screen';
import { isOnboardingRequired } from '../services/onboardingService';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';

export function useBootstrap(): { isChecking: boolean } {
  const navigation = useNavigation<StackNavigation>();
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    let isActive = true;
    void (async () => {
      const required = await isOnboardingRequired();
      if (isActive) {
        setIsChecking(false);
        await SplashScreen.hideAsync();
        navigation.replace(required ? Route.ONBOARDING : Route.HOME);
      }
    })();
    return () => {
      isActive = false;
    };
  }, [navigation]);

  return { isChecking };
}
