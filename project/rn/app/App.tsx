import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as SplashScreen from 'expo-splash-screen';
import * as Linking from 'expo-linking';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { preloadInterstitial } from '../src/ads/interstitial';
import { Route } from '../src/common/enums/routes';
import type { RootStackParamList } from '../src/common/types/navigation';
import Bootstrap from '../src/onboarding/screens/Bootstrap';
import Onboarding from '../src/onboarding/screens/Onboarding';
import Home from '../src/home/screens/Home';
import Scan from '../src/ticket/screens/Scan';
import Manual from '../src/ticket/screens/Manual';
import History from '../src/ticket/screens/History';
import TicketDetail from '../src/ticket/screens/TicketDetail';
import Unavailable from '../src/draw/screens/Unavailable';

// 진입 판정이 끝날 때까지 스플래시를 유지한다 (useBootstrap 에서 숨긴다)
void SplashScreen.preventAutoHideAsync();
preloadInterstitial();

const Stack = createNativeStackNavigator<RootStackParamList>();

// 웹 주소·딥링크(lottolog://)를 화면에 잇는다. 경로는 expo-router 시절과 같다
const linking = {
  prefixes: [Linking.createURL('/')],
  config: {
    screens: {
      [Route.BOOTSTRAP]: '',
      [Route.ONBOARDING]: 'onboarding',
      [Route.HOME]: 'home',
      [Route.SCAN]: 'scan',
      [Route.MANUAL]: 'manual',
      [Route.HISTORY]: 'history',
      [Route.UNAVAILABLE]: 'unavailable',
      [Route.TICKET]: 'ticket/:id',
    },
  },
};

export default function App(): React.ReactElement {
  return (
    <SafeAreaProvider>
      <NavigationContainer linking={linking}>
        <Stack.Navigator initialRouteName={Route.BOOTSTRAP} screenOptions={{ headerShown: false }}>
          <Stack.Screen name={Route.BOOTSTRAP} component={Bootstrap} />
          <Stack.Screen name={Route.ONBOARDING} component={Onboarding} />
          <Stack.Screen name={Route.HOME} component={Home} />
          <Stack.Screen name={Route.SCAN} component={Scan} />
          <Stack.Screen name={Route.MANUAL} component={Manual} />
          <Stack.Screen name={Route.HISTORY} component={History} />
          <Stack.Screen name={Route.TICKET} component={TicketDetail} />
          <Stack.Screen name={Route.UNAVAILABLE} component={Unavailable} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
