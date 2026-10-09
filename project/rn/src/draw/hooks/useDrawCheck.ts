import { useCallback, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { loadDraws, loadOrFetchDraws, type CollectDrawsOutcome } from '../services/drawService';
import { judgeTickets, toDrawState } from '../../common/lib/lottoRules';
import { latestDrawnRound } from '../../common/lib/round';
import { CheckPendingResult } from '../../common/enums/results';
import { DrawStatus, Rank } from '../../common/enums/lotto';
import type { CelebrationState, DrawByRound, DrawState, Ticket, TicketVerdict } from '../../common/types/lotto';

export interface DrawCheck {
  draws: DrawByRound;
  checkingRounds: number[];
  /** 조회 실패가 없으면 빈 문자열 */
  inlineErrorMessage: string;
  /** 방금 판정한 회차에서 당첨이 나온 경우에만 띄운다 */
  celebrationState: CelebrationState;
  load: () => Promise<DrawByRound>;
  checkPending: (tickets: Ticket[], known: DrawByRound) => Promise<CheckPendingResult>;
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
    async (tickets: Ticket[], known: DrawByRound): Promise<CheckPendingResult> => {
      const wanted: Set<number> = new Set([...tickets.map((ticket) => ticket.round), latestDrawnRound()]);
      const pending: number[] = [...wanted].filter((round) => known[round] === undefined);
      if (pending.length === 0) {
        return CheckPendingResult.NOTHING_TO_CHECK;
      }
      setCheckingRounds(pending);
      setInlineErrorMessage('');

      const collected: CollectDrawsOutcome = await loadOrFetchDraws([...wanted]);
      setDraws(collected.draws);
      setCheckingRounds([]);
      setInlineErrorMessage(collected.errorMessage);

      const celebration: CelebrationState = toCelebrationState(tickets, collected.draws, pending);
      if (celebration.isShown) {
        setCelebrationState(celebration);
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      if (collected.failedRounds.length === pending.length) {
        return CheckPendingResult.ALL_FAILED;
      }
      return CheckPendingResult.OK;
    },
    [],
  );

  return {
    draws,
    checkingRounds,
    inlineErrorMessage,
    celebrationState,
    load,
    checkPending,
    dismissCelebration: () => setCelebrationState({ isShown: false }),
  };
}

function toCelebrationState(tickets: Ticket[], draws: DrawByRound, checkedRounds: number[]): CelebrationState {
  let best: CelebrationState = { isShown: false };
  for (const round of [...checkedRounds].sort((left, right) => right - left)) {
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
      best = { isShown: true, celebration: { round, rank: verdict.bestRank, fixedTotal: verdict.fixedTotal } };
    }
  }
  return best;
}
