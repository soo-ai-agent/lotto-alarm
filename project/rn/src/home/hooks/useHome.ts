import { useCallback, useEffect, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { useTicketStore } from '../../ticket/hooks/useTicketStore';
import { useDrawCheck } from '../../draw/hooks/useDrawCheck';
import {
  currentRound,
  daysUntilDraw,
  formatDrawDate,
  formatDrawDateTime,
  latestDrawnRound,
} from '../../common/lib/round';
import { formatWon, judgeTicket } from '../../common/lib/lottoRules';
import { Rank, RoundCheckStatus } from '../../common/enums/lotto';
import { CheckPendingResult } from '../../common/enums/results';
import { DrawCountdownMessages, DrawResultMessages } from '../../draw/enums/messages';
import { EmptyStateMessages, HomeMessages } from '../enums/messages';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import type { Celebration, Draw, Ticket } from '../../common/types/lotto';

export interface HomeView {
  isReady: boolean;
  /** 티켓을 한 장도 등록하지 않은 첫 실행 상태 */
  isEmpty: boolean;
  /** 상단 히어로. 판정이 끝난 지난 회차가 없으면 없음 */
  previousDraw: { round: number; drawDate: string; draw: Draw } | null;
  currentRoundNumber: number;
  /** 헤드라인 아래 한 줄. 빈 상태에서는 스캔 안내로 바뀐다 */
  subline: string;
  currentStatus: RoundCheckStatus;
  statusLabel: string;
  headline: string;
  scanCtaLabel: string;
  /** 이번 회차에 등록한 티켓 전부. 등록 순서대로 */
  currentTickets: Ticket[];
  /** 티켓이 2장 이상일 때만 장수를 보여준다 */
  currentTicketCountLabel: string | null;
  currentDraw: Draw | null;
  previousTicketCount: number;
  inlineErrorMessage: string | null;
  /** 방금 판정한 회차에서 당첨이 나온 경우에만 있다 */
  celebration: Celebration | null;
  isRefreshing: boolean;
  onRefresh: () => void;
  onRetry: () => void;
  onDismissCelebration: () => void;
  onOpenScan: () => void;
  onOpenHistory: () => void;
  onOpenTicket: (id: string) => void;
}

/** 데이터 로딩 effect 는 조립 훅에만 둔다 */
export function useHome(): HomeView {
  const navigation = useNavigation<StackNavigation>();
  const ticketStore = useTicketStore();
  const drawCheck = useDrawCheck();
  const [isReady, setIsReady] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const round = currentRound();

  const runCheck = useCallback(async (): Promise<void> => {
    const [tickets, draws] = await Promise.all([ticketStore.load(), drawCheck.load()]);
    const hasLatestDraw = draws[latestDrawnRound()] !== undefined;
    const result = await drawCheck.checkPending(tickets, draws);
    // 가장 최근 추첨 회차조차 모르는 채로 전부 실패하면 보여줄 결과가 없다 — 전체 화면으로 알린다.
    // 일부 회차만 실패한 경우는 홈이 인라인으로 처리한다
    if (result === CheckPendingResult.ALL_FAILED && !hasLatestDraw) {
      navigation.navigate(Route.UNAVAILABLE);
    }
  }, [drawCheck, navigation, ticketStore]);

  useEffect(() => {
    void runCheck().finally(() => setIsReady(true));
    // 최초 1회만 로드한다
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    currentTickets,
    currentTicketCountLabel: currentTickets.length > 1 ? `${currentTickets.length}장` : null,
    currentDraw,
    previousTicketCount: ticketStore.tickets.filter((ticket) => ticket.round !== round).length,
    inlineErrorMessage: drawCheck.failedRounds.length > 0 ? DrawResultMessages.FETCH_FAILED : null,
    celebration: drawCheck.celebration,
    isRefreshing,
    onRefresh: () => void refresh(),
    onRetry: () => void runCheck(),
    onDismissCelebration: drawCheck.dismissCelebration,
    onOpenScan: () => navigation.navigate(Route.SCAN),
    onOpenHistory: () => navigation.navigate(Route.HISTORY),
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

/** 여러 장이면 회차 전체를 합산해 한 문장으로 말한다 */
function toHeadline({ round, tickets, draw, status, isEmpty }: HeadlineInput): string {
  if (isEmpty) {
    return EmptyStateMessages.NO_TICKET_TITLE;
  }
  if (tickets.length === 0) {
    return `${round}회 티켓이\n아직 없어요`;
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
  const days = daysUntilDraw(round);
  if (days === 0) {
    return `${round}회 추첨은\n오늘 밤이에요`;
  }
  return `${round}회 추첨까지\n${toCountdown(days)}`;
}

function toCountdown(days: number): string {
  if (days === 1) {
    return DrawCountdownMessages.ONE_DAY;
  }
  if (days === 2) {
    return DrawCountdownMessages.TWO_DAYS;
  }
  if (days === 3) {
    return DrawCountdownMessages.THREE_DAYS;
  }
  return `${days}일 남았어요`;
}

/**
 * 히어로는 "가장 최근에 추첨이 끝난 회차" 하나만 보여준다.
 * 오래된 회차를 지난 회차 결과로 내걸지 않으려고 회차 번호로 못 박는다.
 */
function toPreviousDraw(draws: Record<number, Draw>, round: number) {
  const previousRound = latestDrawnRound();
  if (previousRound === round) {
    return null;
  }
  const draw = draws[previousRound];
  if (draw === undefined) {
    return null;
  }
  return { round: previousRound, drawDate: formatDrawDate(previousRound), draw };
}
