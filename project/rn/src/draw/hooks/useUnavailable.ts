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
  onShowMyNumbers: () => void;
}

export function useUnavailable(): UnavailableView {
  const navigation = useNavigation<StackNavigation>();
  const drawCheck = useDrawCheck();

  const retry = useCallback(async (): Promise<void> => {
    const [tickets, draws] = await Promise.all([loadTickets(), loadDraws()]);
    const result = await drawCheck.checkPending(tickets, draws);
    if (result !== CheckPendingResult.ALL_FAILED) navigation.replace(Route.HOME);
  }, [drawCheck, navigation]);

  return {
    isRetrying: drawCheck.checkingRounds.length > 0,
    onRetry: () => void retry(),
    onShowMyNumbers: () => navigation.goBack(),
  };
}
