import { useEffect, useState } from 'react';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { loadTickets } from '../services/ticketService';
import { useDraws } from '../../draw/hooks/useDraws';
import { currentRound, formatDrawDateTime } from '../../common/lib/round';
import { CurrentTicketsMessages } from '../enums/messages';
import { toTicketCards, type TicketCardView } from '../lib/ticketCards';
import { toDrawState } from '../../common/lib/lottoRules';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import type { DrawByRound, DrawState, Ticket } from '../../common/types/lotto';
import { fillMessage } from '../../common/lib/fillMessage';
import { LottoMessages } from '../../common/enums/messages';

export interface CurrentTicketsView {
  title: string;
  roundLabel: string;
  drawLine: string;
  cards: TicketCardView[];
  /** 불러온 뒤 이 회차에 용지가 없을 때 */
  isEmpty: boolean;
  drawState: DrawState;
  /** 당첨번호 조회에 실패하지 않았으면 빈 문자열 */
  errorMessage: string;
  onBack: () => void;
  onOpenTicket: (id: string) => void;
}

export function useCurrentTickets(): CurrentTicketsView {
  const navigation: StackNavigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, Route.CURRENT_TICKETS>>();
  const round: number = params?.round ?? currentRound();
  const [isReady, setIsReady] = useState(false);
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [draws, setDraws] = useState<DrawByRound>({});
  const [errorMessage, setErrorMessage] = useState('');
  const { loadOrFetchDraws } = useDraws();

  useEffect(() => {
    let isActive: boolean = true;
    void (async () => {
      const [loadedTickets, collected] = await Promise.all([loadTickets(), loadOrFetchDraws([round])]);
      if (isActive) {
        setTickets(loadedTickets.filter((ticket) => ticket.round === round));
        setDraws(collected.draws);
        setErrorMessage(collected.errorMessage);
        setIsReady(true);
      }
    })();
    return () => {
      isActive = false;
    };
  }, [round, loadOrFetchDraws]);

  const roundLabel: string = fillMessage(LottoMessages.ROUND, { round });
  const drawState: DrawState = toDrawState(draws, round, false);
  let title: string = roundLabel;
  if (round === currentRound()) {
    title = CurrentTicketsMessages.TITLE;
  }
  return {
    title,
    roundLabel,
    drawLine: formatDrawDateTime(round),
    cards: toTicketCards(tickets, drawState),
    isEmpty: isReady && tickets.length === 0,
    drawState,
    errorMessage,
    onBack: () => navigation.goBack(),
    onOpenTicket: (id: string) => navigation.navigate(Route.TICKET, { id }),
  };
}
