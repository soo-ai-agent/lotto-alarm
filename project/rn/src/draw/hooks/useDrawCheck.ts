import { useCallback, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { loadDraws, loadOrFetchDraws } from '../services/drawService';
import { judgeTicket } from '../../common/lib/lottoRules';
import { latestDrawnRound } from '../../common/lib/round';
import { CheckPendingResult } from '../../common/enums/results';
import { Rank } from '../../common/enums/lotto';
import type { Celebration, DrawByRound, Ticket } from '../../common/types/lotto';

export function useDrawCheck() {
  const [draws, setDraws] = useState<DrawByRound>({});
  const [checkingRounds, setCheckingRounds] = useState<number[]>([]);
  const [failedRounds, setFailedRounds] = useState<number[]>([]);
  /** 조회 실패가 있을 때만 있다 — 문장은 서비스가 만든다 */
  const [inlineErrorMessage, setInlineErrorMessage] = useState<string | null>(null);
  /** 방금 판정한 회차에서 당첨이 나온 경우에만 있다 */
  const [celebration, setCelebration] = useState<Celebration | null>(null);

  const load = useCallback(async (): Promise<DrawByRound> => {
    const loaded = await loadDraws();
    setDraws(loaded);
    return loaded;
  }, []);

  const checkPending = useCallback(
    async (tickets: Ticket[], known: DrawByRound): Promise<CheckPendingResult> => {
      const wanted = new Set([...tickets.map((ticket) => ticket.round), latestDrawnRound()]);
      const pending = [...wanted].filter((round) => known[round] === undefined);
      if (pending.length === 0) {
        return CheckPendingResult.NOTHING_TO_CHECK;
      }
      setCheckingRounds(pending);
      setFailedRounds([]);
      setInlineErrorMessage(null);

      const collected = await loadOrFetchDraws([...wanted]);
      setDraws(collected.draws);
      setCheckingRounds([]);
      setFailedRounds(collected.failedRounds);
      setInlineErrorMessage(collected.errorMessage);

      const won = toCelebration(tickets, collected.draws, pending);
      if (won !== null) {
        setCelebration(won);
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
      return collected.failedRounds.length === pending.length
        ? CheckPendingResult.ALL_FAILED
        : CheckPendingResult.OK;
    },
    [],
  );

  return {
    draws,
    checkingRounds,
    failedRounds,
    inlineErrorMessage,
    celebration,
    load,
    checkPending,
    dismissCelebration: () => setCelebration(null),
  };
}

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
