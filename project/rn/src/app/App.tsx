import React from 'react';
import { NavigationContainer, type LinkingOptions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as SplashScreen from 'expo-splash-screen';
import * as Linking from 'expo-linking';
import * as Notifications from 'expo-notifications';
import { useFonts } from 'expo-font';
import { Dongle_700Bold } from '@expo-google-fonts/dongle';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { preloadInterstitial } from '../ads/interstitial';
import { Route } from '../common/enums/routes';
import { fontFamily } from '../common/design/tokens';
import type { RootStackParamList } from '../common/types/navigation';
import Bootstrap from '../onboarding/screens/Bootstrap';
import Onboarding from '../onboarding/screens/Onboarding';
import Home from '../home/screens/Home';
import Scan from '../ticket/screens/Scan';
import Manual from '../ticket/screens/Manual';
import History from '../ticket/screens/History';
import CurrentTickets from '../ticket/screens/CurrentTickets';
import TicketDetail from '../ticket/screens/TicketDetail';
import Unavailable from '../draw/screens/Unavailable';
import Settings from '../settings/screens/Settings';
import Licenses from '../settings/screens/Licenses';
import { ViewSettingsProvider } from '../settings/components/ViewSettingsProvider';

// 진입 판정이 끝날 때까지 스플래시를 유지한다 (useBootstrap 에서 숨긴다)
void SplashScreen.preventAutoHideAsync();
preloadInterstitial();

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const Stack = createNativeStackNavigator<RootStackParamList>();

const linking: LinkingOptions<RootStackParamList> = {
  prefixes: [Linking.createURL('/')],
  config: {
    screens: {
      [Route.BOOTSTRAP]: '',
      [Route.ONBOARDING]: 'onboarding',
      [Route.HOME]: 'home',
      [Route.SCAN]: 'scan',
      [Route.MANUAL]: 'manual',
      [Route.HISTORY]: 'history',
      [Route.CURRENT_TICKETS]: { path: 'my-numbers', parse: { round: Number } },
      [Route.UNAVAILABLE]: 'unavailable',
      [Route.TICKET]: 'ticket/:id',
      [Route.SETTINGS]: 'settings',
      [Route.LICENSES]: 'licenses',
    },
  },
};

export default function App(): React.ReactElement | null {
  const [isFontLoaded] = useFonts({ [fontFamily.display]: Dongle_700Bold });
  // 서체가 올라오기 전에는 네이티브 스플래시가 화면을 덮고 있다
  if (!isFontLoaded) {
    return null;
  }

  return (
    <SafeAreaProvider>
      <ViewSettingsProvider>
        <NavigationContainer linking={linking}>
          <Stack.Navigator
            initialRouteName={Route.BOOTSTRAP}
            screenOptions={{ headerShown: false, animation: 'fade', animationDuration: 220 }}
          >
            <Stack.Screen name={Route.BOOTSTRAP} component={Bootstrap} />
            <Stack.Screen name={Route.ONBOARDING} component={Onboarding} />
            <Stack.Screen name={Route.HOME} component={Home} />
            <Stack.Screen name={Route.SCAN} component={Scan} />
            <Stack.Screen name={Route.MANUAL} component={Manual} />
            <Stack.Screen name={Route.HISTORY} component={History} />
            <Stack.Screen name={Route.CURRENT_TICKETS} component={CurrentTickets} />
            <Stack.Screen name={Route.TICKET} component={TicketDetail} />
            <Stack.Screen name={Route.UNAVAILABLE} component={Unavailable} />
            <Stack.Screen name={Route.SETTINGS} component={Settings} />
            <Stack.Screen name={Route.LICENSES} component={Licenses} />
          </Stack.Navigator>
        </NavigationContainer>
      </ViewSettingsProvider>
    </SafeAreaProvider>
  );
}
