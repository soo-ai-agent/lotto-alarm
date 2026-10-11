import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { Route } from '../enums/routes';

export type RootStackParamList = {
  [Route.BOOTSTRAP]: undefined;
  [Route.ONBOARDING]: undefined;
  /**
   * 회차를 고른 채로 홈을 연다 — 번호 직접 입력이 지난 회차를 저장했을 때, 스캔의 '기존 용지 보기'(ticketId 와 함께).
   * 앱 첫 진입·딥링크 home 에는 파라미터가 없고, ticketId 는 '기존 용지 보기' 에서만 넘긴다
   */
  [Route.HOME]: {
    round: number;
    ticketId?: string;
    /** 방금 저장한 용지 — 결과를 이미 아는 회차면 홈이 그 용지로 당첨 연출을 띄운다. 스캔·직접 입력 저장에서만 넘긴다 */
    registeredTicketId?: string;
  } | undefined;
  /** 홈에서 보고 있던 회차 — 스캔을 거쳐 번호 직접 입력의 첫 회차가 된다. 딥링크 scan·manual 로 열면 없어 이번 회차 */
  [Route.SCAN]: { round: number } | undefined;
  [Route.MANUAL]: { round: number } | undefined;
  [Route.UNAVAILABLE]: undefined;
  [Route.SETTINGS]: undefined;
  [Route.LICENSES]: undefined;
};

export type StackNavigation = NativeStackNavigationProp<RootStackParamList>;
