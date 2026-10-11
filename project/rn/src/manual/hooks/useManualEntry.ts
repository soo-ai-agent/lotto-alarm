import { useCallback } from 'react';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { loadTickets, registerManual, type RegisterOutcome } from '../../ticket/services/ticketService';
import { showInterstitialIfReady } from '../../ads/interstitial';
import { NUMBERS_PER_GAME } from '../../common/lib/lottoRules';
import { currentRound, formatDrawDate } from '../../common/lib/round';
import { useRoundPicker, type RoundPickerView } from './useRoundPicker';
import {
  useManualGames, type GameTabsView, type NumberPadView, type NumberSlotsView, type PickModeChip
} from './useManualGames';
import { RegisterTicketResult } from '../../common/enums/results';
import { ManualEntryMessages } from '../enums/messages';
import { TicketResultMessages } from '../../ticket/enums/messages';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import type { Ticket } from '../../common/types/lotto';
import { notify } from '../../common/lib/notify';
import { fillMessage } from '../../common/lib/fillMessage';
import { LottoMessages } from '../../common/enums/messages';

export interface ManualRoundHeaderView {
  roundLabel: string;
  subline: string;
  onOpenRoundPicker: () => void;
}

export interface ManualSaveButtonView {
  isSavable: boolean;
  label: string;
  onSave: () => void;
}

export interface ManualEntryView {
  roundHeader: ManualRoundHeaderView;
  roundPicker: RoundPickerView;
  gameTabs: GameTabsView;
  numberSlots: NumberSlotsView;
  pickModes: PickModeChip[];
  numberPad: NumberPadView;
  saveButton: ManualSaveButtonView;
  onBack: () => void;
}

export function useManualEntry(): ManualEntryView {
  const navigation: StackNavigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, Route.MANUAL>>();
  const { round, picker } = useRoundPicker(params?.round ?? currentRound());
  const { games, isSavable, remaining, gameTabs, numberSlots, pickModes, numberPad } = useManualGames();

  const save = useCallback(async (): Promise<void> => {
    const tickets: Ticket[] = await loadTickets();
    const outcome: RegisterOutcome = await registerManual(round, games, tickets);
    if (outcome.result !== RegisterTicketResult.OK) {
      notify.info(TicketResultMessages[outcome.result]);
      return;
    }
    notify.info(TicketResultMessages.SAVED);
    showInterstitialIfReady();
    navigation.replace(Route.HOME, { round, registeredTicketId: outcome.ticket.id });
  }, [games, round, navigation]);

  let saveLabel: string;
  if (isSavable) {
    saveLabel = fillMessage(ManualEntryMessages.SAVE, { gameCount: games.length });
  } else {
    saveLabel = fillMessage(ManualEntryMessages.NEED_MORE_NUMBERS, { remaining });
  }

  const subline: string = fillMessage(ManualEntryMessages.SUBLINE, {
    drawDate: formatDrawDate(round),
    numberCount: NUMBERS_PER_GAME,
  });

  return {
    roundHeader: {
      roundLabel: fillMessage(LottoMessages.ROUND, { round }),
      subline,
      onOpenRoundPicker: picker.onOpen,
    },
    roundPicker: picker,
    gameTabs,
    numberSlots,
    pickModes,
    numberPad,
    saveButton: {
      isSavable,
      label: saveLabel,
      onSave: () => {
        if (isSavable) {
          void save();
        }
      },
    },
    onBack: () => navigation.goBack(),
  };
}
