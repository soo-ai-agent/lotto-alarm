import { useEffect, useState } from 'react';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { useTicketStore, type TicketStore } from '../../ticket/hooks/useTicketStore';
import { useDrawCheck, type DrawCheck } from '../../draw/hooks/useDrawCheck';
import { useDrawAlert, type DrawAlertView } from '../../alert/hooks/useDrawAlert';
import { useNow } from './useNow';
import { usePullToRefresh, type PullToRefresh } from './usePullToRefresh';
import { currentRound, latestDrawnRound } from '../../common/lib/round';
import { toDrawState } from '../../common/lib/lottoRules';
import { toHomeContent, type HeroLabels, type HomeContent } from '../lib/homeLabels';
import { usePurchasedTickets, type PurchasedTicketsView } from './usePurchasedTickets';
import { useRoundSelect, type RoundSelect, type RoundSelectSheetView } from '../../round/hooks/useRoundSelect';
import { CheckPendingResult } from '../../common/enums/results';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import type { CelebrationState, Draw, DrawState, Ticket } from '../../common/types/lotto';

export interface HomeHeroView extends HeroLabels {
  isChecking: boolean;
  roundSelectLabel: string;
  onOpenRoundSelect: () => void;
}

export interface HomeView extends PullToRefresh {
  isReady: boolean;
  isEmpty: boolean;
  hero: HomeHeroView;
  roundSelectSheet: RoundSelectSheetView;
  /** 고른 회차의 추첨이 끝났을 때만 당첨번호 카드를 그린다 — 아니면 빈 목록 */
  drawnNumbers: Draw[];
  scanCtaLabel: string;
  hasPurchasedTickets: boolean;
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
  const { params } = useRoute<RouteProp<RootStackParamList, Route.HOME>>();
  const ticketStore: TicketStore = useTicketStore();
  const drawCheck: DrawCheck = useDrawCheck();
  const drawAlert: DrawAlertView = useDrawAlert();
  const [isReady, setIsReady] = useState(false);
  const now: Date = useNow();
  const thisRound: number = currentRound(now);
  const roundSelect: RoundSelect = useRoundSelect(
    ticketStore.tickets, drawCheck.draws, thisRound, params?.round ?? thisRound,
  );
  const round: number = roundSelect.selectedRound;
  const { loadRound } = drawCheck;

  const runCheck = (registeredTicketId: string): Promise<void> =>
    checkAllDraws(ticketStore, drawCheck, registeredTicketId, () => navigation.navigate(Route.UNAVAILABLE));

  useEffect(() => {
    // 방금 저장한 용지는 처음 한 번만 연출 대상이다 — 당겨서 새로고침에는 넘기지 않는다
    void runCheck(params?.registeredTicketId ?? '').finally(() => setIsReady(true));
    // 다시 판정은 당겨서 새로고침(refresh)이 맡는다 — runCheck 가 바뀌어도 여기서는 다시 돌리지 않는다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    void loadRound(round);
  }, [round, loadRound]);

  const pullToRefresh: PullToRefresh = usePullToRefresh(() => runCheck(''));
  const currentTickets: Ticket[] = ticketStore.tickets.filter((ticket) => ticket.round === round);
  const isChecking: boolean = drawCheck.checkingRounds.includes(round);
  const drawState: DrawState = toDrawState(drawCheck.draws, round, isChecking);
  const purchasedTickets: PurchasedTicketsView = usePurchasedTickets(
    currentTickets, drawState, () => void ticketStore.load(), params?.ticketId ?? params?.registeredTicketId ?? '',
  );
  const content: HomeContent = toHomeContent({
    round, now, tickets: currentTickets, drawState,
    hasNoTicket: ticketStore.tickets.length === 0, isCurrentRound: roundSelect.isCurrentRound,
  });

  const hero: HomeHeroView = {
    ...content.heroLabels, isChecking,
    roundSelectLabel: content.roundSelectLabel, onOpenRoundSelect: roundSelect.onOpenSheet,
  };
  return {
    isReady, isEmpty: content.isEmptyHome, hero, roundSelectSheet: roundSelect.sheet, drawnNumbers: content.drawnNumbers,
    scanCtaLabel: content.ctaLabel, hasPurchasedTickets: currentTickets.length > 0, purchasedTickets,
    inlineErrorMessage: drawCheck.inlineErrorMessage, celebrationState: drawCheck.celebrationState, drawAlert,
    ...pullToRefresh,
    onRetry: () => void runCheck(''),
    onDismissCelebration: drawCheck.dismissCelebration,
    onOpenScan: () => navigation.navigate(Route.SCAN, { round }),
    onOpenSettings: () => navigation.navigate(Route.SETTINGS),
  };
}

/** 용지·당첨번호를 다시 읽고 판정한다. 가장 최근 회차조차 모르는 채로 전부 실패하면 연결 불가 화면으로 간다 */
async function checkAllDraws(
  ticketStore: TicketStore,
  drawCheck: DrawCheck,
  registeredTicketId: string,
  onUnavailable: () => void,
): Promise<void> {
  const [tickets, draws] = await Promise.all([ticketStore.load(), drawCheck.load()]);
  const hasLatestDraw: boolean = draws[latestDrawnRound()] !== undefined;
  const result: CheckPendingResult = await drawCheck.checkPending(tickets, draws, registeredTicketId);
  if (result === CheckPendingResult.ALL_FAILED && !hasLatestDraw) {
    onUnavailable();
  }
}
