import { useCallback, useEffect, useState } from 'react';
import { type RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { loadTickets, removeTicket } from '../services/ticketService';
import { useDraws } from '../../draw/hooks/useDraws';
import { toTicketDetailContent, type TicketDetailContent } from '../lib/ticketDetail';
import { TicketResultMessages } from '../enums/messages';
import { TicketDetailKind } from '../enums/ticketDetail';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import { notify } from '../../common/lib/notify';

export interface TicketDetailView {
  content: TicketDetailContent;
  isDeleteSheetOpen: boolean;
  onAskDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
  onBack: () => void;
}

export function useTicketDetail(): TicketDetailView {
  const navigation: StackNavigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, Route.TICKET>>();
  const [content, setContent] = useState<TicketDetailContent>({ kind: TicketDetailKind.EMPTY });
  const [isDeleteSheetOpen, setIsDeleteSheetOpen] = useState(false);
  const { loadDraws } = useDraws();

  useEffect(() => {
    let isActive: boolean = true;
    void (async () => {
      const [tickets, draws] = await Promise.all([loadTickets(), loadDraws()]);
      if (isActive) {
        setContent(toTicketDetailContent(tickets, draws, params.id));
      }
    })();
    return () => {
      isActive = false;
    };
  }, [params.id, loadDraws]);

  const remove = useCallback(async (): Promise<void> => {
    await removeTicket(params.id);
    setIsDeleteSheetOpen(false);
    notify.info(TicketResultMessages.DELETED);
    navigation.replace(Route.HOME);
  }, [params.id, navigation]);

  return {
    content,
    isDeleteSheetOpen,
    onAskDelete: () => setIsDeleteSheetOpen(true),
    onCancelDelete: () => setIsDeleteSheetOpen(false),
    onConfirmDelete: () => void remove(),
    onBack: () => navigation.goBack(),
  };
}
