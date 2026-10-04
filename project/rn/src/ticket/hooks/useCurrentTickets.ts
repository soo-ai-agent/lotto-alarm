import { useEffect, useState } from 'react';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { loadTickets } from '../services/ticketService';
import { useDraws } from '../../draw/hooks/useDraws';
import { currentRound, formatDrawDateTime } from '../../common/lib/round';
import { RoundCheckStatus } from '../../common/enums/lotto';
import { CurrentTicketsMessages } from '../enums/messages';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import type { Draw, Ticket } from '../../common/types/lotto';
import { fillMessage } from '../../common/lib/fillMessage';
import { LottoMessages } from '../../common/enums/messages';

export interface CurrentTicketsView {
  isReady: boolean;
  title: string;
  roundLabel: string;
  drawLine: string;
  tickets: Ticket[];
  /** 아직 추첨 전이거나 조회에 실패하면 없다 */
  draw: Draw | null;
  status: RoundCheckStatus;
  /** 당첨번호 조회에 실패했을 때만 있다 — 화면이 인라인으로 그린다 */
  errorMessage: string | null;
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
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const drawStore = useDraws();

  useEffect(() => {
    let isActive = true;
    void (async () => {
      const [loadedTickets, collected] = await Promise.all([loadTickets(), drawStore.loadOrFetch([round])]);
      if (isActive) {
        setTickets(loadedTickets.filter((ticket) => ticket.round === round));
        setDraw(collected.draws[round] ?? null);
        setErrorMessage(collected.errorMessage);
        setIsReady(true);
      }
    })();
    return () => {
      isActive = false;
    };
  }, [round, drawStore]);

  const roundLabel = fillMessage(LottoMessages.ROUND, { round });
  return {
    isReady,
    title: round === currentRound() ? CurrentTicketsMessages.TITLE : roundLabel,
    roundLabel,
    drawLine: formatDrawDateTime(round),
    tickets,
    draw,
    status: draw === null ? RoundCheckStatus.WAITING_DRAW : RoundCheckStatus.DONE,
    errorMessage,
    onBack: () => navigation.goBack(),
    onOpenTicket: (id: string) => navigation.navigate(Route.TICKET, { id }),
  };
}
