import { useEffect, useState } from 'react';
import { useNavigation, useRoute, type RouteProp } from '@react-navigation/native';
import { loadTickets, registerManual, type RegisterOutcome } from '../../ticket/services/ticketService';
import { useTicketStore, type TicketStore } from '../../ticket/hooks/useTicketStore';
import { useDrawCheck, type DrawCheck } from '../../draw/hooks/useDrawCheck';
import {
  useRoundSelect, type RoundNavView, type RoundSelect, type RoundSelectSheetView
} from '../../round/hooks/useRoundSelect';
import { useAlertAsk, type AlertAskView } from '../../alert/hooks/useAlertAsk';
import {
  useManualGames, type GameTabsView, type ManualGamesView, type NumberPadView, type NumberSlotsView
} from './useManualGames';
import { currentRound } from '../../common/lib/round';
import { RegisterTicketResult } from '../../common/enums/results';
import { TicketResultMessages } from '../../ticket/enums/messages';
import { Route } from '../../common/enums/routes';
import type { RootStackParamList, StackNavigation } from '../../common/types/navigation';
import type { Game, Ticket } from '../../common/types/lotto';
import type { SelectOption } from '../../common/types/selectOption';

/** 저장이 막힌 번호 묶음과 그 까닭 — 번호를 고치면 games 가 새 배열이 되어 안내가 저절로 사라진다 */
interface SaveFailure {
  games: Game[];
  message: string;
}

export interface ManualEntryView {
  roundNav: RoundNavView;
  roundSelectSheet: RoundSelectSheetView;
  gameTabs: GameTabsView;
  numberSlots: NumberSlotsView;
  pickModes: SelectOption[];
  numberPad: NumberPadView;
  /** 저장 버튼 위 안내 한 줄 — 저장이 막혔으면 그 까닭 */
  hint: string;
  isSavable: boolean;
  alertAsk: AlertAskView;
  onRemoveGame: () => void;
  onSave: () => void;
  onBack: () => void;
}

export function useManualEntry(): ManualEntryView {
  const navigation: StackNavigation = useNavigation();
  const { params } = useRoute<RouteProp<RootStackParamList, Route.MANUAL>>();
  const ticketStore: TicketStore = useTicketStore();
  const drawCheck: DrawCheck = useDrawCheck();
  const thisRound: number = currentRound();
  const roundSelect: RoundSelect = useRoundSelect(
    ticketStore.tickets, drawCheck.draws, thisRound, params?.round ?? thisRound,
  );
  const manualGames: ManualGamesView = useManualGames();
  const alertAsk: AlertAskView = useAlertAsk();
  const [failure, setFailure] = useState<SaveFailure>({ games: [], message: '' });
  const round: number = roundSelect.selectedRound;
  const { games } = manualGames;

  const loadSavedTickets = ticketStore.load;
  const loadSavedDraws = drawCheck.load;
  useEffect(() => {
    // 회차 선택 시트가 회차마다 내 용지 요약을 적는다
    void loadSavedTickets();
    void loadSavedDraws();
  }, [loadSavedTickets, loadSavedDraws]);

  const save = async (): Promise<void> => {
    const tickets: Ticket[] = await loadTickets();
    const outcome: RegisterOutcome = await registerManual(round, games, tickets);
    if (outcome.result !== RegisterTicketResult.OK) {
      setFailure({ games, message: TicketResultMessages[outcome.result] });
      return;
    }
    const saved: Ticket = outcome.ticket;
    await alertAsk.ask(tickets.length === 0, () => {
      navigation.replace(Route.HOME, { round, registeredTicketId: saved.id });
    });
  };

  let hint: string = manualGames.hint;
  if (failure.games === games) {
    hint = failure.message;
  }

  return {
    roundNav: roundSelect.nav,
    roundSelectSheet: roundSelect.sheet,
    gameTabs: manualGames.gameTabs,
    numberSlots: manualGames.numberSlots,
    pickModes: manualGames.pickModes,
    numberPad: manualGames.numberPad,
    hint,
    isSavable: manualGames.isSavable,
    alertAsk,
    onRemoveGame: manualGames.onRemoveGame,
    onSave: () => void save(),
    onBack: () => navigation.goBack(),
  };
}
