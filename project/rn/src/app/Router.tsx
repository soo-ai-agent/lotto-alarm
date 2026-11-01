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
import Unavailable from '../draw/screens/Unavailable';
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
      [Route.UNAVAILABLE]: 'unavailable',
      [Route.SETTINGS]: 'settings',
      [Route.LICENSES]: 'licenses',
    },
  },
};

export function Router(): React.ReactElement {
  return (
    <NavigationContainer linking={linking} onReady={() => { void SplashScreen.hideAsync(); }}>
      <Stack.Navigator
        initialRouteName={Route.BOOTSTRAP}
        screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 220 }}
      >
        <Stack.Screen name={Route.BOOTSTRAP} component={Bootstrap} />
        <Stack.Screen name={Route.ONBOARDING} component={Onboarding} />
        <Stack.Screen name={Route.HOME} component={Home} />
        <Stack.Screen name={Route.SCAN} component={Scan} />
        <Stack.Screen name={Route.MANUAL} component={Manual} />
        <Stack.Screen name={Route.UNAVAILABLE} component={Unavailable} />
        <Stack.Screen name={Route.SETTINGS} component={Settings} />
        <Stack.Screen name={Route.LICENSES} component={Licenses} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
