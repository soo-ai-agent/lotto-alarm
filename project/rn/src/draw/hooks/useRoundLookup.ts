import { useCallback, useState } from 'react';
import { loadOrFetchDraws } from '../services/drawService';
import { formatDrawDateWithYear, latestDrawnRound } from '../../common/lib/round';
import { DrawResultMessages } from '../enums/messages';
import { listRounds } from '../lib/roundList';
import type { Draw, DrawByRound } from '../../common/types/lotto';

export interface RoundLookupRow {
  round: number;
  dateLine: string;
  isOpen: boolean;
  /** 조회가 끝난 회차만 있다 */
  draw: Draw | null;
  isChecking: boolean;
  /** 조회에 실패한 회차만 채운다 — 팝업 대신 행 안에 그린다 */
  errorMessage: string;
  onToggle: () => void;
}

export function useRoundLookup(): RoundLookupRow[] {
  const [openRound, setOpenRound] = useState<number | null>(null);
  const [drawByRound, setDrawByRound] = useState<DrawByRound>({});
  const [checkingRound, setCheckingRound] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const check = useCallback(async (round: number): Promise<void> => {
    setCheckingRound(round);
    try {
      const collected = await loadOrFetchDraws([round]);
      const found = collected.draws[round];
      if (found === undefined) {
        setErrorMessage(collected.errorMessage ?? DrawResultMessages.WAITING_DRAW);
        return;
      }
      setDrawByRound((previous) => ({ ...previous, [round]: found }));
    } finally {
      setCheckingRound(null);
    }
  }, []);

  const toggle = useCallback(
    (round: number): void => {
      setErrorMessage('');
      if (openRound === round) {
        setOpenRound(null);
        return;
      }
      setOpenRound(round);
      if (drawByRound[round] === undefined) {
        void check(round);
      }
    },
    [openRound, drawByRound, check],
  );

  const rows: RoundLookupRow[] = [];
  for (const round of listRounds(latestDrawnRound())) {
    const isOpen = openRound === round;
    rows.push({
      round,
      dateLine: formatDrawDateWithYear(round),
      isOpen,
      draw: drawByRound[round] ?? null,
      isChecking: checkingRound === round,
      errorMessage: isOpen ? errorMessage : '',
      onToggle: () => toggle(round),
    });
  }
  return rows;
}
