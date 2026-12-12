import { useState } from 'react';
import { toPayoutGuide, type PayoutGuide } from '../lib/payoutGuide';
import { Rank } from '../../common/enums/lotto';

export type PayoutGuideState = { isOpen: false } | { isOpen: true; guide: PayoutGuide };

export interface PayoutGuideView {
  state: PayoutGuideState;
  /** 그 용지의 가장 높은 등수에 맞는 안내를 연다 */
  onOpen: (rank: Rank) => void;
  onClose: () => void;
}

/** round — 받는 기한을 그 회차의 추첨일에서 센다 */
export function usePayoutGuide(round: number): PayoutGuideView {
  const [state, setState] = useState<PayoutGuideState>({ isOpen: false });

  return {
    state,
    onOpen: (rank: Rank) => setState({ isOpen: true, guide: toPayoutGuide(rank, round) }),
    onClose: () => setState({ isOpen: false }),
  };
}
