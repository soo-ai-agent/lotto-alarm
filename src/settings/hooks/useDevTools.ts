import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { previewDrawAlert } from '../../alert/services/drawAlertService';
import { fixedPrizeOf } from '../../common/lib/lottoRules';
import { currentRound } from '../../common/lib/round';
import { fillMessage } from '../../common/lib/fillMessage';
import { Rank } from '../../common/enums/lotto';
import { LottoMessages } from '../../common/enums/messages';
import { Route } from '../../common/enums/routes';
import type { Celebration, CelebrationState } from '../../common/types/lotto';
import type { StackNavigation } from '../../common/types/navigation';

/** 낙첨(Rank.NONE)은 연출이 없어 넣지 않는다 */
const PREVIEW_RANKS: readonly Rank[] = [Rank.FIRST, Rank.SECOND, Rank.THIRD, Rank.FOURTH, Rank.FIFTH];

export interface RankPreviewButton {
  rank: Rank;
  label: string;
  onPress: () => void;
}

export interface DevToolsView {
  rankButtons: RankPreviewButton[];
  /** 등수를 고른 뒤에만 띄운다 */
  celebrationState: CelebrationState;
  onDismissCelebration: () => void;
  onSendAlert: () => void;
  onOpenOnboarding: () => void;
}

export function useDevTools(): DevToolsView {
  const navigation: StackNavigation = useNavigation();
  const [celebrationState, setCelebrationState] = useState<CelebrationState>({ isShown: false });

  const round: number = currentRound(new Date());

  const rankButtons: RankPreviewButton[] = [];
  for (const rank of PREVIEW_RANKS) {
    const celebration: Celebration = { round, rank, prizeTotal: fixedPrizeOf(rank) };
    rankButtons.push({
      rank,
      label: fillMessage(LottoMessages.RANK, { rank }),
      onPress: () => setCelebrationState({ isShown: true, celebration }),
    });
  }

  return {
    rankButtons,
    celebrationState,
    onDismissCelebration: () => setCelebrationState({ isShown: false }),
    onSendAlert: () => void previewDrawAlert(),
    onOpenOnboarding: () => navigation.navigate(Route.ONBOARDING),
  };
}
