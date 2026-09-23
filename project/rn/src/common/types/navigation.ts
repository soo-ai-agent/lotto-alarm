import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Route } from '../enums/routes';

export type RootStackParamList = {
  [Route.BOOTSTRAP]: undefined;
  [Route.ONBOARDING]: undefined;
  [Route.HOME]: undefined;
  [Route.SCAN]: undefined;
  [Route.MANUAL]: undefined;
  [Route.HISTORY]: undefined;
  [Route.ROUND_LOOKUP]: undefined;
  [Route.CURRENT_TICKETS]: undefined;
  [Route.UNAVAILABLE]: undefined;
  [Route.TICKET]: { id: string };
};

export type StackNavigation = NativeStackNavigationProp<RootStackParamList>;
