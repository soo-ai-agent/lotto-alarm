import React from 'react';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { preloadInterstitial } from '../src/ads/interstitial';

// 진입 판정이 끝날 때까지 스플래시를 유지한다 (useBootstrap 에서 숨긴다)
void SplashScreen.preventAutoHideAsync();
preloadInterstitial();

export default function RootLayout(): React.ReactElement {
  return (
    <SafeAreaProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </SafeAreaProvider>
  );
}
