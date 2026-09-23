import { useCallback, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { fetchDraw, loadDraws, saveDraws } from '../services/drawService';
import { judgeTicket } from '../../common/lib/lottoRules';
import { latestDrawnRound } from '../../common/lib/round';
import { CheckPendingResult, CheckRoundResult } from '../../common/enums/results';
import { Rank } from '../../common/enums/lotto';
import { DrawResultMessages } from '../enums/messages';
import { useServiceErrorHandler } from '../../common/hooks/useServiceErrorHandler';
import type { Celebration, DrawByRound, Ticket } from '../../common/types/lotto';

/** 미판정 회차만 조회한다. 전체 화면 로딩 없이 회차 단위로 표시 */
export function useDrawCheck() {
  const [draws, setDraws] = useState<DrawByRound>({});
  const [checkingRounds, setCheckingRounds] = useState<number[]>([]);
  const [failedRounds, setFailedRounds] = useState<number[]>([]);
  /** 방금 판정한 회차에서 당첨이 나온 경우에만 있다 */
  const [celebration, setCelebration] = useState<Celebration | null>(null);
  const toHandledError = useServiceErrorHandler();

  const load = useCallback(async (): Promise<DrawByRound> => {
    const loaded = await loadDraws();
    setDraws(loaded);
    return loaded;
  }, []);

  const checkPending = useCallback(
    async (tickets: Ticket[], known: DrawByRound): Promise<CheckPendingResult> => {
      // 티켓이 없어도 지난 회차 결과 히어로를 채우려고 최근 추첨 회차를 함께 조회한다
      const wanted = new Set([...tickets.map((ticket) => ticket.round), latestDrawnRound()]);
      const pending = [...wanted].filter((round) => known[round] === undefined);
      if (pending.length === 0) {
        return CheckPendingResult.NOTHING_TO_CHECK;
      }
      setCheckingRounds(pending);
      setFailedRounds([]);

      const collected: DrawByRound = { ...known };
      const failed: number[] = [];

      for (const round of pending) {
        try {
          const outcome = await fetchDraw(round);
          if (outcome.result !== CheckRoundResult.OK || outcome.draw === null) {
            continue;
          }
          collected[round] = outcome.draw;
        } catch (error) {
          toHandledError(error, DrawResultMessages.FETCH_FAILED);
          failed.push(round);
        }
      }

      setDraws(collected);
      setCheckingRounds([]);
      setFailedRounds(failed);
      await saveDraws(collected);

      const won = toCelebration(tickets, collected, pending);
      if (won !== null) {
        setCelebration(won);
        // 햅틱은 당첨 확인 순간에만
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      return failed.length === pending.length ? CheckPendingResult.ALL_FAILED : CheckPendingResult.OK;
    },
    [toHandledError],
  );

  return {
    draws,
    checkingRounds,
    failedRounds,
    celebration,
    load,
    checkPending,
    dismissCelebration: () => setCelebration(null),
  };
}

/** 방금 판정한 회차 중 가장 높은 등수 하나만 축하한다. 낙첨이면 아무것도 하지 않는다 */
function toCelebration(
  tickets: Ticket[],
  draws: DrawByRound,
  checkedRounds: number[],
): Celebration | null {
  let best: Celebration | null = null;
  for (const round of [...checkedRounds].sort((left, right) => right - left)) {
    const draw = draws[round];
    if (draw === undefined) {
      continue;
    }
    let bestRank = Rank.NONE;
    let fixedTotal = 0;
    for (const ticket of tickets.filter((candidate) => candidate.round === round)) {
      const verdict = judgeTicket(ticket, draw);
      if (verdict.bestRank !== Rank.NONE && (bestRank === Rank.NONE || verdict.bestRank < bestRank)) {
        bestRank = verdict.bestRank;
      }
      fixedTotal += verdict.fixedTotal;
    }

    if (bestRank === Rank.NONE) {

      continue;

    }
    if (best === null || bestRank < best.rank) best = { round, rank: bestRank, fixedTotal };
  }
  return best;
}
