import { useState } from 'react';

interface AdBannerState {
  hasFailed: boolean;
  onFailed: () => void;
}

export function useAdBanner(): AdBannerState {
  const [hasFailed, setHasFailed] = useState(false);
  return { hasFailed, onFailed: () => setHasFailed(true) };
}
