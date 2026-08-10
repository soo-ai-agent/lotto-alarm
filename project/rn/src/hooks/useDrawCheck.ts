import { useCallback, useState } from 'react';
import * as Haptics from 'expo-haptics';
import { fetchDraw, loadDraws, saveDraws } from '../services/drawService';
import { judgeTicket } from '../lib/lottoRules';
import { CheckRoundResult } from '../enums/results';
import { Rank } from '../enums/lotto';
import { DrawResultMessages } from '../enums/messages';
import { useServiceErrorHandler } from './useServiceErrorHandler';
import type { DrawByRound, Ticket } from '../types/lotto';

/** 미판정 회차만 조회한다. 전체 화면 로딩 없이 회차 단위로 표시 */
export function useDrawCheck() {
  const [draws, setDraws] = useState<DrawByRound>({});
  const [checkingRounds, setCheckingRounds] = useState<number[]>([]);
  const [failedRounds, setFailedRounds] = useState<number[]>([]);
  const toHandledError = useServiceErrorHandler();

  const load = useCallback(async (): Promise<DrawByRound> => {
    const loaded = await loadDraws();
    setDraws(loaded);
    return loaded;
  }, []);

  const checkPending = useCallback(
    async (tickets: Ticket[], known: DrawByRound): Promise<void> => {
      const pending = [...new Set(tickets.map((ticket) => ticket.round))].filter(
        (round) => known[round] === undefined,
      );
      if (pending.length === 0) return;

      setCheckingRounds(pending);
      setFailedRounds([]);

      const collected: DrawByRound = { ...known };
      const failed: number[] = [];
      let hasWin = false;

      for (const round of pending) {
        try {
          const outcome = await fetchDraw(round);
          if (outcome.result !== CheckRoundResult.OK || outcome.draw === null) continue;
          collected[round] = outcome.draw;
          hasWin =
            hasWin ||
            tickets
              .filter((ticket) => ticket.round === round)
              .some((ticket) => judgeTicket(ticket, outcome.draw!).bestRank !== Rank.NONE);
        } catch (error) {
          toHandledError(error, DrawResultMessages.FETCH_FAILED);
          failed.push(round);
        }
      }

      setDraws(collected);
      setCheckingRounds([]);
      setFailedRounds(failed);
      await saveDraws(collected);
      // 햅틱은 당첨 확인 순간에만
      if (hasWin) await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    },
    [toHandledError],
  );

  return { draws, checkingRounds, failedRounds, load, checkPending };
}
