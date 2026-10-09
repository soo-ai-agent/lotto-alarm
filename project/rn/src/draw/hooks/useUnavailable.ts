import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTicketStore, type TicketStore } from '../../ticket/hooks/useTicketStore';
import { loadDraws } from '../services/drawService';
import { useDrawCheck, type DrawCheck } from './useDrawCheck';
import { CheckPendingResult } from '../../common/enums/results';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';

export interface UnavailableView {
  isRetrying: boolean;
  onRetry: () => void;
  onShowTickets: () => void;
}

export function useUnavailable(): UnavailableView {
  const navigation: StackNavigation = useNavigation();
  const drawCheck: DrawCheck = useDrawCheck();
  const ticketStore: TicketStore = useTicketStore();

  const retry = useCallback(async (): Promise<void> => {
    const [tickets, draws] = await Promise.all([ticketStore.load(), loadDraws()]);
    const result: CheckPendingResult = await drawCheck.checkPending(tickets, draws);
    if (result !== CheckPendingResult.ALL_FAILED) {
      navigation.replace(Route.HOME);
    }
  }, [drawCheck, ticketStore, navigation]);

  return {
    isRetrying: drawCheck.checkingRounds.length > 0,
    onRetry: () => void retry(),
    onShowTickets: () => navigation.goBack(),
  };
}
