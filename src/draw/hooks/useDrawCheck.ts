import { useCallback, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { loadDraws, loadOrFetchDraws, toRoundsToFetch, type CollectDrawsOutcome } from '../services/drawService';
import { judgeTickets, toDrawState } from '../../common/lib/lottoRules';
import { isDrawn, latestDrawnRound } from '../../common/lib/round';
import { CheckPendingResult } from '../../common/enums/results';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import type { CelebrationState, DrawByRound, DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

export interface DrawCheck {
  draws: DrawByRound;
  checkingRounds: number[];
  /** 조회 실패가 없으면 빈 문자열 */
  inlineErrorMessage: string;
  /** 방금 판정한 회차, 또는 방금 저장한 용지에서 당첨이 나온 경우에만 띄운다 */
  celebrationState: CelebrationState;
  load: () => Promise<DrawByRound>;
  /** registeredTicketId — 방금 저장한 용지. 없으면 빈 문자열 */
  checkPending: (tickets: Ticket[], known: DrawByRound, registeredTicketId: string) => Promise<CheckPendingResult>;
  /** 홈에서 고른 회차 — 추첨이 끝났는데 기기에 당첨번호가 없으면 받아 온다 */
  loadRound: (round: number) => Promise<void>;
  dismissCelebration: () => void;
}

export function useDrawCheck(): DrawCheck {
  const [draws, setDraws] = useState<DrawByRound>({});
  const [checkingRounds, setCheckingRounds] = useState<number[]>([]);
  const [inlineErrorMessage, setInlineErrorMessage] = useState('');
  const [celebrationState, setCelebrationState] = useState<CelebrationState>({ isShown: false });

  const load = useCallback(async (): Promise<DrawByRound> => {
    const loaded: DrawByRound = await loadDraws();
    setDraws(loaded);
    return loaded;
  }, []);

  const checkPending = useCallback(
    async (tickets: Ticket[], known: DrawByRound, registeredTicketId: string): Promise<CheckPendingResult> => {
      const wanted: number[] = [...new Set([...tickets.map((ticket) => ticket.round), latestDrawnRound()])];
      // 당첨금만 다시 받는 회차는 이미 결과를 보여 줬다 — 확인 중 표시·축하 연출은 처음 받는 회차만
      const pending: number[] = wanted.filter((round) => known[round] === undefined);
      // 결과를 이미 아는 회차의 용지를 방금 저장했으면 그 용지 하나도 연출 대상이다
      const candidates: Ticket[] = tickets.filter(
        (ticket) => pending.includes(ticket.round) || ticket.id === registeredTicketId,
      );

      let draws: DrawByRound = known;
      let result: CheckPendingResult = CheckPendingResult.NOTHING_TO_CHECK;
      if (toRoundsToFetch(wanted, known).length > 0) {
        setCheckingRounds(pending);
        setInlineErrorMessage('');
        const collected: CollectDrawsOutcome = await loadOrFetchDraws(wanted);
        setDraws(collected.draws);
        setCheckingRounds([]);
        setInlineErrorMessage(collected.errorMessage);
        draws = collected.draws;
        result = CheckPendingResult.OK;
        if (pending.length > 0 && collected.failedRounds.length === pending.length) {
          result = CheckPendingResult.ALL_FAILED;
        }
      }

      const celebration: CelebrationState = toCelebrationState(candidates, draws);
      if (celebration.isShown) {
        setCelebrationState(celebration);
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      return result;
    },
    [],
  );

  const loadRound = useCallback(async (round: number): Promise<void> => {
    if (!isDrawn(round)) {
      return;
    }
    // 이미 저장된 회차까지 확인 중으로 바꾸면 당첨번호·탭이 한 번 사라졌다 돌아온다
    const known: DrawByRound = await loadDraws();
    if (known[round] === undefined) {
      setCheckingRounds([round]);
    }
    const collected: CollectDrawsOutcome = await loadOrFetchDraws([round]);
    setDraws(collected.draws);
    setCheckingRounds([]);
    setInlineErrorMessage(collected.errorMessage);
  }, []);

  return {
    draws,
    checkingRounds,
    inlineErrorMessage,
    celebrationState,
    load,
    checkPending,
    loadRound,
    dismissCelebration: () => setCelebrationState({ isShown: false }),
  };
}

function toCelebrationState(tickets: Ticket[], draws: DrawByRound): CelebrationState {
  let best: CelebrationState = { isShown: false };
  const rounds: number[] = [...new Set(tickets.map((ticket) => ticket.round))];
  for (const round of rounds.sort((left, right) => right - left)) {
    const drawState: DrawState = toDrawState(draws, round, false);
    if (drawState.status !== DrawStatus.DRAWN) {
      continue;
    }
    const roundTickets: Ticket[] = tickets.filter((ticket) => ticket.round === round);
    const verdict: TicketVerdict = judgeTickets(roundTickets, drawState.draw);
    if (verdict.bestRank === Rank.NONE) {
      continue;
    }
    if (!best.isShown || verdict.bestRank < best.celebration.rank) {
      best = { isShown: true, celebration: { round, rank: verdict.bestRank, prizeTotal: verdict.prizeTotal } };
    }
  }
  return best;
}
