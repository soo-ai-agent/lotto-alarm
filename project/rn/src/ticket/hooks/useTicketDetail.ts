import { useCallback, useEffect, useState } from 'react';
import { type RouteProp, useNavigation, useRoute } from '@react-navigation/native';
import { loadTickets, removeTicket } from '../services/ticketService';
import { useDraws } from '../../draw/hooks/useDraws';
import { formatDrawDate, formatRegisteredDate } from '../../common/lib/round';
import { formatWon, judgeGame, judgeTicket } from '../../common/lib/lottoRules';
import { Rank, RoundCheckStatus } from '../../common/enums/lotto';
import { TicketDetailMessages, TicketResultMessages, TicketSourceMessages } from '../enums/messages';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import { notify } from '../../common/lib/notify';
import type { Draw, Game, Ticket } from '../../common/types/lotto';
import { fillMessage } from '../../common/lib/fillMessage';

export interface DetailGameRow {
  game: Game;
  status: RoundCheckStatus;
  /** 판정 전에는 없다 */
  rank?: Rank;
  prize?: number;
  matched?: number[];
}

export interface TicketDetailView {
  isReady: boolean;
  /** 삭제 직후처럼 용지가 사라진 경우 없다 */
  ticket: Ticket | null;
  draw: Draw | null;
  roundLine: string;
  headline: string;
  registeredLine: string;
  rows: DetailGameRow[];
  myGamesLabel: string;
  isDeleteSheetOpen: boolean;
  onAskDelete: () => void;
  onCancelDelete: () => void;
  onConfirmDelete: () => void;
  onBack: () => void;
}

export function useTicketDetail(): TicketDetailView {
  const navigation = useNavigation<StackNavigation>();
  const params = useRoute<RouteProp<RootStackParamList, typeof Route.TICKET>>().params;
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [draw, setDraw] = useState<Draw | null>(null);
  const [isReady, setIsReady] = useState(false);
  const [isDeleteSheetOpen, setIsDeleteSheetOpen] = useState(false);
  const drawStore = useDraws();

  useEffect(() => {
    let isActive = true;
    void (async () => {
      const [tickets, draws] = await Promise.all([loadTickets(), drawStore.load()]);
      if (isActive) {
        const found = tickets.find((candidate) => candidate.id === params.id) ?? null;
        setTicket(found);
        setDraw(found === null ? null : draws[found.round] ?? null);
        setIsReady(true);
      }
    })();
    return () => {
      isActive = false;
    };
  }, [params.id, drawStore]);

  const remove = useCallback(async (): Promise<void> => {
    const tickets = await loadTickets();
    await removeTicket(params.id, tickets);
    setIsDeleteSheetOpen(false);
    notify.info(TicketResultMessages.DELETED);
    navigation.replace(Route.HOME);
  }, [params.id, navigation]);

  const rows = toRows(ticket, draw);
  return {
    isReady,
    ticket,
    draw,
    roundLine: ticket === null ? '' : toRoundLine(ticket),
    headline: toHeadline(ticket, draw),
    registeredLine: ticket === null ? '' : toRegisteredLine(ticket),
    rows,
    myGamesLabel: fillMessage(TicketDetailMessages.MY_GAMES, { count: rows.length }),
    isDeleteSheetOpen,
    onAskDelete: () => setIsDeleteSheetOpen(true),
    onCancelDelete: () => setIsDeleteSheetOpen(false),
    onConfirmDelete: () => void remove(),
    onBack: () => navigation.goBack(),
  };
}

function toRoundLine(ticket: Ticket): string {
  const drawDate = formatDrawDate(ticket.round);
  return fillMessage(TicketDetailMessages.ROUND_LINE, { round: ticket.round, drawDate });
}

function toHeadline(ticket: Ticket | null, draw: Draw | null): string {
  if (ticket === null || draw === null) {
    return TicketDetailMessages.WAITING_HEADLINE;
  }
  const verdict = judgeTicket(ticket, draw);
  if (verdict.bestRank === Rank.NONE) {
    return TicketDetailMessages.NO_MATCH_HEADLINE;
  }
  if (verdict.fixedTotal > 0) {
    return fillMessage(TicketDetailMessages.WON_PRIZE, { prize: formatWon(verdict.fixedTotal) });
  }
  return fillMessage(TicketDetailMessages.WON_RANK, { rank: verdict.bestRank });
}

function toRegisteredLine(ticket: Ticket): string {
  return fillMessage(TicketDetailMessages.REGISTERED_LINE, {
    registeredDate: formatRegisteredDate(ticket.registeredAt),
    source: TicketSourceMessages[ticket.source],
  });
}

function toRows(ticket: Ticket | null, draw: Draw | null): DetailGameRow[] {
  if (ticket === null) {
    return [];
  }
  return ticket.games.map((game) => {
    if (draw === null) {
      return { game, status: RoundCheckStatus.WAITING_DRAW };
    }
    const verdict = judgeGame(game.numbers, draw);
    return {
      game,
      status: RoundCheckStatus.DONE,
      rank: verdict.rank,
      prize: verdict.fixedPrize,
      matched: verdict.matched,
    };
  });
}
