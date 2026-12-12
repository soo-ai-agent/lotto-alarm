import React from 'react';
import * as ExpoSplashScreen from 'expo-splash-screen';
import { Providers } from './src/app/Providers';
import { Router } from './src/app/Router';
import './src/app/lib/prepareApp';

/**
 * 공식문서: 리소스를 가져오는 동안 스플래시 화면을 표시 상태로 유지하세요
 * https://docs.expo.dev/versions/v54.0.0/sdk/splash-screen/#splashscreenpreventautohideasync
 */
void ExpoSplashScreen.preventAutoHideAsync();

export default function App(): React.ReactElement {
  return (
    <React.StrictMode>
      <Providers>
        <Router />
      </Providers>
    </React.StrictMode>
  );
}
