import { useEffect, useState } from 'react';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { loadTickets } from '../services/ticketService';
import { loadDraws } from '../../draw/services/drawService';
import { currentRound, formatDrawDateTime } from '../../common/lib/round';
import { RoundCheckStatus } from '../../common/enums/lotto';
import { CurrentTicketsMessages } from '../enums/messages';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import type { Draw, Ticket } from '../../common/types/lotto';

export interface CurrentTicketsView {
  isReady: boolean;
  title: string;
  round: number;
  drawLine: string;
  tickets: Ticket[];
  /** 아직 추첨 전이면 없다 */
  draw: Draw | null;
  status: RoundCheckStatus;
  onBack: () => void;
  onOpenTicket: (id: string) => void;
}

export function useCurrentTickets(): CurrentTicketsView {
  const navigation = useNavigation<StackNavigation>();
  const { params } = useRoute<RouteProp<RootStackParamList, Route.CURRENT_TICKETS>>();
  const round = params?.round ?? currentRound();
  const [isReady, setIsReady] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [draw, setDraw] = useState<Draw | null>(null);

  useEffect(() => {
    let isActive = true;
    void (async () => {
      const [loadedTickets, draws] = await Promise.all([loadTickets(), loadDraws()]);
      if (isActive) {
        setTickets(loadedTickets.filter((ticket) => ticket.round === round));
        setDraw(draws[round] ?? null);
        setIsReady(true);
      }
    })();
    return () => {
      isActive = false;
    };
  }, [round]);

  return {
    isReady,
    title: round === currentRound() ? CurrentTicketsMessages.TITLE : `${round}회 내 번호`,
    round,
    drawLine: formatDrawDateTime(round),
    tickets,
    draw,
    status: draw === null ? RoundCheckStatus.WAITING_DRAW : RoundCheckStatus.DONE,
    onBack: () => navigation.goBack(),
    onOpenTicket: (id: string) => navigation.navigate(Route.TICKET, { id }),
  };
}
