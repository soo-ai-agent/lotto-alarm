import React from 'react';
import { NavigationContainer, type LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Linking from 'expo-linking';
import * as SplashScreen from 'expo-splash-screen';
import { Route } from '../common/enums/routes';
import type { RootStackParamList } from '../common/types/navigation';
import Bootstrap from '../onboarding/screens/Bootstrap';
import Onboarding from '../onboarding/screens/Onboarding';
import Home from '../home/screens/Home';
import Scan from '../scan/screens/Scan';
import Manual from '../manual/screens/Manual';
import Settings from '../settings/screens/Settings';
import Licenses from '../settings/screens/Licenses';

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL('/')],
  config: {
    screens: {
      [Route.BOOTSTRAP]: '',
      [Route.ONBOARDING]: 'onboarding',
      [Route.HOME]: { path: 'home', parse: { round: Number } },
      [Route.SCAN]: { path: 'scan', parse: { round: Number } },
      [Route.MANUAL]: { path: 'manual', parse: { round: Number } },
      [Route.SETTINGS]: 'settings',
      [Route.LICENSES]: 'licenses',
    },
  },
};

export function Router(): React.ReactElement {
  return (
    // 딥링크로 열면 첫 화면이 Bootstrap 이 아니다 — 어느 화면으로 시작하든 여기서 네이티브 스플래시를 걷는다
    <NavigationContainer linking={linking} onReady={() => void SplashScreen.hideAsync()}>
      <Stack.Navigator
        initialRouteName={Route.BOOTSTRAP}
        screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 220 }}
      >
        <Stack.Screen name={Route.BOOTSTRAP} component={Bootstrap} />
        <Stack.Screen name={Route.ONBOARDING} component={Onboarding} />
        <Stack.Screen name={Route.HOME} component={Home} />
        <Stack.Screen name={Route.SCAN} component={Scan} />
        <Stack.Screen name={Route.MANUAL} component={Manual} />
        <Stack.Screen name={Route.SETTINGS} component={Settings} />
        <Stack.Screen name={Route.LICENSES} component={Licenses} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
