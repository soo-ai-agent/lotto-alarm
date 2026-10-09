import { useCallback, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTicketStore, type TicketStore } from '../../ticket/hooks/useTicketStore';
import { useDrawCheck, type DrawCheck } from '../../draw/hooks/useDrawCheck';
import { useDrawAlert, type DrawAlertView } from '../../draw/hooks/useDrawAlert';
import { useNow } from './useNow';
import { usePullToRefresh, type PullToRefresh } from './usePullToRefresh';
import { currentRound, formatDrawDateTime, latestDrawnRound } from '../../common/lib/round';
import { toDrawState } from '../../common/lib/lottoRules';
import { toHeadline, toPurchasedTicketsLabels, toStatusLabel, type PurchasedTicketsLabels } from '../lib/homeLabels';
import { CheckPendingResult } from '../../common/enums/results';
import { EmptyStateMessages, HomeMessages } from '../enums/messages';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import type { CelebrationState, DrawState, Ticket } from '../../common/types/lotto';

export interface PurchasedTicketsView extends PurchasedTicketsLabels {
  onOpenTicket: (id: string) => void;
  onOpenAll: () => void;
}

export interface HomeHeroView {
  isEmpty: boolean;
  statusLabel: string;
  headline: string;
  subline: string;
  isChecking: boolean;
  onOpenHistory: () => void;
}

export interface HomeView extends PullToRefresh {
  isReady: boolean;
  isEmpty: boolean;
  hero: HomeHeroView;
  scanCtaLabel: string;
  purchasedTickets: PurchasedTicketsView;
  /** 조회 실패가 없으면 빈 문자열 */
  inlineErrorMessage: string;
  celebrationState: CelebrationState;
  drawAlert: DrawAlertView;
  onRetry: () => void;
  onDismissCelebration: () => void;
  onOpenScan: () => void;
  onOpenSettings: () => void;
}

export function useHome(): HomeView {
  const navigation: StackNavigation = useNavigation();
  const ticketStore: TicketStore = useTicketStore();
  const drawCheck: DrawCheck = useDrawCheck();
  const drawAlert: DrawAlertView = useDrawAlert();
  const [isReady, setIsReady] = useState(false);
  const now: Date = useNow();

  const round: number = currentRound(now);

  const runCheck = useCallback(async (): Promise<void> => {
    const [tickets, draws] = await Promise.all([ticketStore.load(), drawCheck.load()]);
    const hasLatestDraw: boolean = draws[latestDrawnRound()] !== undefined;
    const result: CheckPendingResult = await drawCheck.checkPending(tickets, draws);
    if (result === CheckPendingResult.ALL_FAILED && !hasLatestDraw) {
      navigation.navigate(Route.UNAVAILABLE);
    }
  }, [drawCheck, navigation, ticketStore]);

  useEffect(() => {
    void runCheck().finally(() => setIsReady(true));
    // 다시 판정은 당겨서 새로고침(refresh)이 맡는다 — runCheck 가 바뀌어도 여기서는 다시 돌리지 않는다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pullToRefresh: PullToRefresh = usePullToRefresh(runCheck);

  const isEmpty: boolean = ticketStore.tickets.length === 0;
  const currentTickets: Ticket[] = ticketStore.tickets.filter((ticket) => ticket.round === round);
  const isChecking: boolean = drawCheck.checkingRounds.includes(round);
  const drawState: DrawState = toDrawState(drawCheck.draws, round, isChecking);

  let headline: string;
  let subline: string;
  let scanCtaLabel: string;
  if (isEmpty) {
    headline = EmptyStateMessages.NO_TICKET_TITLE;
    subline = EmptyStateMessages.NO_TICKET_BODY;
    scanCtaLabel = HomeMessages.FIRST_SCAN_CTA;
  } else {
    headline = toHeadline({ round, now, tickets: currentTickets, drawState });
    subline = formatDrawDateTime(round);
    scanCtaLabel = HomeMessages.SCAN_CTA;
  }

  return {
    isReady,
    isEmpty,
    hero: {
      isEmpty,
      statusLabel: toStatusLabel(drawState, currentTickets.length),
      headline,
      subline,
      isChecking,
      onOpenHistory: () => navigation.navigate(Route.HISTORY),
    },
    scanCtaLabel,
    purchasedTickets: {
      ...toPurchasedTicketsLabels(currentTickets, drawState),
      onOpenTicket: (id: string) => navigation.navigate(Route.TICKET, { id }),
      onOpenAll: () => navigation.navigate(Route.CURRENT_TICKETS),
    },
    inlineErrorMessage: drawCheck.inlineErrorMessage,
    celebrationState: drawCheck.celebrationState,
    drawAlert,
    ...pullToRefresh,
    onRetry: () => void runCheck(),
    onDismissCelebration: drawCheck.dismissCelebration,
    onOpenScan: () => navigation.navigate(Route.SCAN),
    onOpenSettings: () => navigation.navigate(Route.SETTINGS),
  };
}
