import { useCallback, useState } from 'react';
import { loadDraws, loadOrFetchDraws, type CollectDrawsOutcome } from '../services/drawService';
import type { DrawByRound } from '../../common/types/lotto';

export function useDraws() {
  const [draws, setDraws] = useState<DrawByRound>({});

  const load = useCallback(async (): Promise<DrawByRound> => {
    const loaded = await loadDraws();
    setDraws(loaded);
    return loaded;
  }, []);

  const loadOrFetch = useCallback(async (rounds: number[]): Promise<CollectDrawsOutcome> => {
    const collected = await loadOrFetchDraws(rounds);
    setDraws(collected.draws);
    return collected;
  }, []);

  return { draws, load, loadOrFetch };
}
