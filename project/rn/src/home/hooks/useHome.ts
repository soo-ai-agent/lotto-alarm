import { useCallback, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTicketStore } from '../../ticket/hooks/useTicketStore';
import { useDrawCheck } from '../../draw/hooks/useDrawCheck';
import { useDrawAlert, type DrawAlertView } from '../../draw/hooks/useDrawAlert';
import {
  currentRound,
  formatDrawDateTime,
  latestDrawnRound,
  timeUntilDraw,
} from '../../common/lib/round';
import { formatWon, judgeTicket } from '../../common/lib/lottoRules';
import { countGames, HOME_GAME_LIMIT, toHomeTickets } from '../lib/homeTickets';
import { Rank, RoundCheckStatus } from '../../common/enums/lotto';
import { CheckPendingResult } from '../../common/enums/results';
import { DrawResultMessages } from '../../draw/enums/messages';
import { EmptyStateMessages, HomeMessages } from '../enums/messages';
import { CurrentTicketsMessages } from '../../ticket/enums/messages';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import type { Celebration, Draw, Ticket } from '../../common/types/lotto';

export interface HomeView {
  isReady: boolean;
  isEmpty: boolean;
  /** 상단 히어로. 판정이 끝난 지난 회차가 없으면 없음 */
  previousDraw: { round: number; draw: Draw } | null;
  currentRoundNumber: number;
  subline: string;
  currentStatus: RoundCheckStatus;
  statusLabel: string;
  headline: string;
  scanCtaLabel: string;
  currentTickets: Ticket[];
  /** 용지가 2장 이상일 때만 장수를 보여준다 */
  currentTicketCountLabel: string | null;
  /** 홈에 다 담기지 않아 접은 게임이 있을 때만 있다 */
  moreGamesLabel: string | null;
  onOpenCurrentTickets: () => void;
  currentDraw: Draw | null;
  previousTicketCount: number;
  inlineErrorMessage: string | null;
  /** 방금 판정한 회차에서 당첨이 나온 경우에만 있다 */
  celebration: Celebration | null;
  /** 추첨 결과 알림 권한·예약 상태 */
  drawAlert: DrawAlertView;
  isRefreshing: boolean;
  onRefresh: () => void;
  onRetry: () => void;
  onDismissCelebration: () => void;
  onOpenScan: () => void;
  onOpenHistory: () => void;
  onOpenRoundLookup: () => void;
  onOpenTicket: (id: string) => void;
}

export function useHome(): HomeView {
  const navigation = useNavigation<StackNavigation>();
  const ticketStore = useTicketStore();
  const drawCheck = useDrawCheck();
  const drawAlert = useDrawAlert();
  const [isReady, setIsReady] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  /** 값 자체는 쓰지 않는다 — 초가 바뀔 때 카운트다운을 다시 그리려고 둔다 */
  const [, setSecondTick] = useState(0);

  const round = currentRound();

  const runCheck = useCallback(async (): Promise<void> => {
    const [tickets, draws] = await Promise.all([ticketStore.load(), drawCheck.load()]);
    const hasLatestDraw = draws[latestDrawnRound()] !== undefined;
    const result = await drawCheck.checkPending(tickets, draws);
    if (result === CheckPendingResult.ALL_FAILED && !hasLatestDraw) {
      navigation.navigate(Route.UNAVAILABLE);
    }
  }, [drawCheck, navigation, ticketStore]);

  useEffect(() => {
    void runCheck().finally(() => setIsReady(true));
    // 최초 1회만 로드한다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 추첨까지 남은 시간을 초 단위로 다시 그린다
  useEffect(() => {
    const timer = setInterval(() => setSecondTick((previous) => previous + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const refresh = useCallback(async (): Promise<void> => {
    setIsRefreshing(true);
    await runCheck();
    setIsRefreshing(false);
  }, [runCheck]);

  const isEmpty = ticketStore.tickets.length === 0;
  const currentTickets = ticketStore.tickets.filter((ticket) => ticket.round === round);
  const currentDraw = drawCheck.draws[round] ?? null;
  const status = toStatus(currentDraw, drawCheck.checkingRounds.includes(round), drawCheck.failedRounds.includes(round));

  return {
    isReady,
    isEmpty,
    previousDraw: toPreviousDraw(drawCheck.draws, round),
    currentRoundNumber: round,
    subline: isEmpty ? EmptyStateMessages.NO_TICKET_BODY : formatDrawDateTime(round),
    currentStatus: status,
    statusLabel: toStatusLabel(status, currentTickets.length),
    headline: toHeadline({ round, tickets: currentTickets, draw: currentDraw, status, isEmpty }),
    scanCtaLabel: isEmpty ? HomeMessages.FIRST_SCAN_CTA : HomeMessages.SCAN_CTA,
    currentTickets: toHomeTickets(currentTickets),
    currentTicketCountLabel: currentTickets.length > 1 ? `${currentTickets.length}장` : null,
    moreGamesLabel: toMoreGamesLabel(currentTickets),
    onOpenCurrentTickets: () => navigation.navigate(Route.CURRENT_TICKETS),
    currentDraw,
    previousTicketCount: ticketStore.tickets.filter((ticket) => ticket.round !== round).length,
    inlineErrorMessage: drawCheck.failedRounds.length > 0 ? DrawResultMessages.FETCH_FAILED : null,
    celebration: drawCheck.celebration,
    drawAlert,
    isRefreshing,
    onRefresh: () => void refresh(),
    onRetry: () => void runCheck(),
    onDismissCelebration: drawCheck.dismissCelebration,
    onOpenScan: () => navigation.navigate(Route.SCAN),
    onOpenHistory: () => navigation.navigate(Route.HISTORY),
    onOpenRoundLookup: () => navigation.navigate(Route.ROUND_LOOKUP),
    onOpenTicket: (id: string) => navigation.navigate(Route.TICKET, { id: id }),
  };
}

function toStatus(draw: Draw | null, isChecking: boolean, isFailed: boolean): RoundCheckStatus {
  if (isChecking) {
    return RoundCheckStatus.CHECKING;
  }
  if (isFailed) {
    return RoundCheckStatus.FAILED;
  }
  return draw === null ? RoundCheckStatus.WAITING_DRAW : RoundCheckStatus.DONE;
}

function toStatusLabel(status: RoundCheckStatus, ticketCount: number): string {
  if (ticketCount === 0) {
    return DrawResultMessages.NOT_REGISTERED;
  }
  if (status === RoundCheckStatus.CHECKING) {
    return DrawResultMessages.CHECKING;
  }
  if (status === RoundCheckStatus.DONE) {
    return DrawResultMessages.DONE;
  }
  return DrawResultMessages.WAITING_DRAW;
}

interface HeadlineInput {
  round: number;
  tickets: Ticket[];
  draw: Draw | null;
  status: RoundCheckStatus;
  isEmpty: boolean;
}

function toHeadline({ round, tickets, draw, status, isEmpty }: HeadlineInput): string {
  if (isEmpty) {
    return EmptyStateMessages.NO_TICKET_TITLE;
  }
  if (tickets.length === 0) {
    return `${round}회 용지가\n아직 없어요`;
  }
  if (status === RoundCheckStatus.CHECKING) {
    return `${round}회 결과를\n확인하고 있어요`;
  }
  if (draw === null) {
    return toCountdownHeadline(round);
  }
  const verdict = toRoundVerdict(tickets, draw);
  if (verdict.bestRank === Rank.NONE) {
    return `${round}회 결과가\n확인됐어요`;
  }
  if (verdict.fixedTotal > 0) {
    return `${round}회,\n${formatWon(verdict.fixedTotal)} 당첨됐어요`;
  }
  return `${round}회,\n${verdict.bestRank}등 당첨됐어요`;
}

function toRoundVerdict(tickets: Ticket[], draw: Draw): { bestRank: Rank; fixedTotal: number } {
  let bestRank = Rank.NONE;
  let fixedTotal = 0;
  for (const ticket of tickets) {
    const verdict = judgeTicket(ticket, draw);
    if (verdict.bestRank !== Rank.NONE && (bestRank === Rank.NONE || verdict.bestRank < bestRank)) {
      bestRank = verdict.bestRank;
    }
    fixedTotal += verdict.fixedTotal;
  }
  return { bestRank, fixedTotal };
}

function toCountdownHeadline(round: number): string {
  const { days, hours, minutes, seconds } = timeUntilDraw(round);
  if (days === 0 && hours === 0) {
    return `${round}회 추첨까지\n${minutes}분 ${seconds}초 남았어요`;
  }
  if (days === 0) {
    return `${round}회 추첨까지\n${hours}시간 ${minutes}분 ${seconds}초 남았어요`;
  }
  return `${round}회 추첨까지\n${days}일 ${hours}시간 ${minutes}분 ${seconds}초 남았어요`;
}

function toMoreGamesLabel(tickets: Ticket[]): string | null {
  const total = countGames(tickets);
  if (total <= HOME_GAME_LIMIT) {
    return null;
  }
  return `${CurrentTicketsMessages.OPEN} (${total}게임)`;
}

function toPreviousDraw(draws: Record<number, Draw>, round: number) {
  const previousRound = latestDrawnRound();
  if (previousRound === round) {
    return null;
  }
  const draw = draws[previousRound];
  if (draw === undefined) {
    return null;
  }
  return { round: previousRound, draw };
}
