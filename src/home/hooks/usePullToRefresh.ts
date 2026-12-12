import { useCallback, useState } from 'react';

export interface PullToRefresh {
  isRefreshing: boolean;
  onRefresh: () => void;
}

export function usePullToRefresh(reload: () => Promise<void>): PullToRefresh {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = useCallback(async (): Promise<void> => {
    setIsRefreshing(true);
    try {
      await reload();
    } finally {
      setIsRefreshing(false);
    }
  }, [reload]);

  return { isRefreshing, onRefresh: () => void refresh() };
}
