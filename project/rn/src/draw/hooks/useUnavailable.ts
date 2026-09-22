import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { loadTickets } from '../../ticket/services/ticketService';
import { loadDraws } from '../services/drawService';
import { useDrawCheck } from './useDrawCheck';
import { CheckPendingResult } from '../../common/enums/results';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';

export interface UnavailableView {
  isRetrying: boolean;
  onRetry: () => void;
  /** 조회를 포기하고 저장된 티켓만 보러 홈으로 돌아간다 */
  onShowMyNumbers: () => void;
}

/**
 * 추첨 결과 서버에 아예 닿지 못할 때의 전체 화면.
 * 일부 회차만 실패하면 홈이 인라인으로 처리하고, 여기까지 오지 않는다.
 */
export function useUnavailable(): UnavailableView {
  const navigation = useNavigation<StackNavigation>();
  const drawCheck = useDrawCheck();

  const retry = useCallback(async (): Promise<void> => {
    const [tickets, draws] = await Promise.all([loadTickets(), loadDraws()]);
    const result = await drawCheck.checkPending(tickets, draws);
    // 한 회차라도 채워졌으면 결과가 있는 홈으로 새로 들어간다
    if (result !== CheckPendingResult.ALL_FAILED) navigation.replace(Route.HOME);
  }, [drawCheck, navigation]);

  return {
    isRetrying: drawCheck.checkingRounds.length > 0,
    onRetry: () => void retry(),
    onShowMyNumbers: () => navigation.goBack(),
  };
}
