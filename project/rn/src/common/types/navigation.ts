import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Route } from '../enums/routes';

export type RootStackParamList = {
  [Route.BOOTSTRAP]: undefined;
  [Route.ONBOARDING]: undefined;
  [Route.HOME]: undefined;
  [Route.SCAN]: undefined;
  [Route.MANUAL]: undefined;
  [Route.HISTORY]: undefined;
  /** 파라미터가 없으면 이번 회차(홈 진입), 이전 회차 목록에서는 그 회차를 넘긴다 */
  [Route.CURRENT_TICKETS]: { round: number } | undefined;
  [Route.UNAVAILABLE]: undefined;
  [Route.TICKET]: { id: string };
  [Route.SETTINGS]: undefined;
  [Route.LICENSES]: undefined;
};

export type StackNavigation = NativeStackNavigationProp<RootStackParamList>;
