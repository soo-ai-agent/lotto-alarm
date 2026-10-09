import { useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import Constants from 'expo-constants';
import * as SplashScreen from 'expo-splash-screen';
import { isOnboardingRequired } from '../services/onboardingService';
import { SplashMessages } from '../enums/onboardingMessages';
import { Route } from '../../common/enums/routes';
import { fillMessage } from '../../common/lib/fillMessage';
import type { StackNavigation } from '../../common/types/navigation';

/** 네이티브 스플래시를 걷은 뒤 로고 애니메이션 화면을 보여 주는 시간 */
const SPLASH_MS: number = 2000;

// expoConfig 는 앱 설정을 못 읽으면 null 이고, version 은 app.json 에서 선택 항목이다
const APP_VERSION: string = Constants.expoConfig?.version ?? '';

export function useBootstrap(): { versionLabel: string } {
  const navigation: StackNavigation = useNavigation();

  useEffect(() => {
    let isActive: boolean = true;
    void (async () => {
      const isRequired: boolean = await isOnboardingRequired();
      await SplashScreen.hideAsync();
      await new Promise((resolve) => setTimeout(resolve, SPLASH_MS));
      if (isActive) {
        let firstScreen: Route.ONBOARDING | Route.HOME = Route.HOME;
        if (isRequired) {
          firstScreen = Route.ONBOARDING;
        }
        navigation.replace(firstScreen);
      }
    })();
    return () => {
      isActive = false;
    };
  }, [navigation]);

  return { versionLabel: fillMessage(SplashMessages.VERSION, { version: APP_VERSION }) };
}
