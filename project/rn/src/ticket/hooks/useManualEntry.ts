import { useCallback } from 'react';
import { useNavigation } from '@react-navigation/native';
import { loadTickets, registerManual } from '../services/ticketService';
import { showInterstitialIfReady } from '../../ads/interstitial';
import { NUMBERS_PER_GAME } from '../../common/lib/lottoRules';
import { currentRound, formatDrawDate } from '../../common/lib/round';
import { useRoundPicker, type RoundPickerView } from './useRoundPicker';
import {
  useManualGames, type GameTabsView, type NumberPadView, type NumberSlotsView, type PickModeChip
} from './useManualGames';
import { RegisterTicketResult } from '../../common/enums/results';
import { ManualEntryMessages, TicketResultMessages } from '../enums/messages';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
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
  const { round, picker } = useRoundPicker();
  const { games, isSavable, remaining, gameTabs, numberSlots, pickModes, numberPad } = useManualGames();

  const save = useCallback(async (): Promise<void> => {
    const tickets: Ticket[] = await loadTickets();
    const result: RegisterTicketResult = await registerManual(round, games, tickets);
    if (result !== RegisterTicketResult.OK) {
      notify.info(TicketResultMessages[result]);
      return;
    }
    notify.info(TicketResultMessages.SAVED);
    showInterstitialIfReady();
    if (round === currentRound()) {
      navigation.replace(Route.HOME);
    } else {
      navigation.replace(Route.CURRENT_TICKETS, { round });
    }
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
