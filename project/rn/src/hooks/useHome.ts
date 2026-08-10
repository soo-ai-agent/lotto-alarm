import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import { useTicketStore } from './useTicketStore';
import { useDrawCheck } from './useDrawCheck';
import { currentRound, formatDrawDate, formatDrawDateTime } from '../lib/round';
import { formatWon, judgeTicket } from '../lib/lottoRules';
import { Rank, RoundCheckStatus } from '../enums/lotto';
import { DrawResultMessages } from '../enums/messages';
import type { Draw, Ticket } from '../types/lotto';

export interface HomeView {
  isReady: boolean;
  /** 상단 히어로. 판정이 끝난 지난 회차가 없으면 없음 */
  previousDraw: { round: number; drawDate: string; draw: Draw } | null;
  currentRoundNumber: number;
  currentDrawDateTime: string;
  currentStatus: RoundCheckStatus;
  statusLabel: string;
  headline: string;
  /** 이번 회차에 등록한 티켓 전부. 등록 순서대로 */
  currentTickets: Ticket[];
  /** 티켓이 2장 이상일 때만 장수를 보여준다 */
  currentTicketCountLabel: string | null;
  currentDraw: Draw | null;
  previousTicketCount: number;
  inlineErrorMessage: string | null;
  isRefreshing: boolean;
  onRefresh: () => void;
  onRetry: () => void;
  onOpenScan: () => void;
  onOpenHistory: () => void;
  onOpenTicket: (id: string) => void;
}

/** 데이터 로딩 effect 는 조립 훅에만 둔다 */
export function useHome(): HomeView {
  const router = useRouter();
  const ticketStore = useTicketStore();
  const drawCheck = useDrawCheck();
  const [isReady, setIsReady] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const round = currentRound();

  const runCheck = useCallback(async (): Promise<void> => {
    const [tickets, draws] = await Promise.all([ticketStore.load(), drawCheck.load()]);
    await drawCheck.checkPending(tickets, draws);
  }, [drawCheck, ticketStore]);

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

  const currentTickets = ticketStore.tickets.filter((ticket) => ticket.round === round);
  const currentDraw = drawCheck.draws[round] ?? null;
  const status = toStatus(currentDraw, drawCheck.checkingRounds.includes(round), drawCheck.failedRounds.includes(round));

  return {
    isReady,
    previousDraw: toPreviousDraw(drawCheck.draws, round),
    currentRoundNumber: round,
    currentDrawDateTime: formatDrawDateTime(round),
    currentStatus: status,
    statusLabel: toStatusLabel(status, currentTickets.length),
    headline: toHeadline(round, currentTickets, currentDraw),
    currentTickets,
    currentTicketCountLabel: currentTickets.length > 1 ? `${currentTickets.length}장` : null,
    currentDraw,
    previousTicketCount: ticketStore.tickets.filter((ticket) => ticket.round !== round).length,
    inlineErrorMessage: drawCheck.failedRounds.length > 0 ? DrawResultMessages.FETCH_FAILED : null,
    isRefreshing,
    onRefresh: () => void refresh(),
    onRetry: () => void runCheck(),
    onOpenScan: () => router.push('/scan'),
    onOpenHistory: () => router.push('/history'),
    onOpenTicket: (id: string) => router.push(`/ticket/${id}`),
  };
}

function toStatus(draw: Draw | null, isChecking: boolean, isFailed: boolean): RoundCheckStatus {
  if (isChecking) return RoundCheckStatus.CHECKING;
  if (isFailed) return RoundCheckStatus.FAILED;
  return draw === null ? RoundCheckStatus.WAITING_DRAW : RoundCheckStatus.DONE;
}

function toStatusLabel(status: RoundCheckStatus, ticketCount: number): string {
  if (ticketCount === 0) return DrawResultMessages.NOT_REGISTERED;
  if (status === RoundCheckStatus.CHECKING) return DrawResultMessages.CHECKING;
  if (status === RoundCheckStatus.DONE) return DrawResultMessages.DONE;
  return DrawResultMessages.WAITING_DRAW;
}

/** 여러 장이면 회차 전체를 합산해 한 문장으로 말한다 */
function toHeadline(round: number, tickets: Ticket[], draw: Draw | null): string {
  if (tickets.length === 0) return `${round}회 티켓이\n아직 없어요`;
  if (draw === null) return `${round}회 추첨을\n기다리고 있어요`;

  let bestRank = Rank.NONE;
  let fixedTotal = 0;
  for (const ticket of tickets) {
    const verdict = judgeTicket(ticket, draw);
    if (verdict.bestRank !== Rank.NONE && (bestRank === Rank.NONE || verdict.bestRank < bestRank)) {
      bestRank = verdict.bestRank;
    }
    fixedTotal += verdict.fixedTotal;
  }

  if (bestRank === Rank.NONE) return `${round}회 결과가\n확인됐어요`;
  if (fixedTotal > 0) return `${round}회,\n${formatWon(fixedTotal)} 당첨됐어요`;
  return `${round}회,\n${bestRank}등 당첨됐어요`;
}

function toPreviousDraw(draws: Record<number, Draw>, round: number) {
  const previousRound = Object.keys(draws)
    .map(Number)
    .filter((candidate) => candidate !== round)
    .sort((a, b) => b - a)[0];
  if (previousRound === undefined) return null;
  return { round: previousRound, drawDate: formatDrawDate(previousRound), draw: draws[previousRound] };
}
