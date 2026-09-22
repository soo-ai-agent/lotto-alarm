import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Route } from '../enums/routes';

/** 화면별 파라미터. 티켓 상세만 id 를 받는다 */
export type RootStackParamList = {
  [Route.BOOTSTRAP]: undefined;
  [Route.ONBOARDING]: undefined;
  [Route.HOME]: undefined;
  [Route.SCAN]: undefined;
  [Route.MANUAL]: undefined;
  [Route.HISTORY]: undefined;
  [Route.UNAVAILABLE]: undefined;
  [Route.TICKET]: { id: string };
};

export type StackNavigation = NativeStackNavigationProp<RootStackParamList>;
