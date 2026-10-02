import { useCallback, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { loadTickets, registerManual } from '../services/ticketService';
import { showInterstitialIfReady } from '../../ads/interstitial';
import {
  GAME_LABELS,
  MAX_GAMES,
  MAX_NUMBER,
  MIN_NUMBER,
  NUMBERS_PER_GAME,
  isCompleteGame,
} from '../../common/lib/lottoRules';
import { currentRound, formatDrawDate } from '../../common/lib/round';
import { GameLabel, PickMode } from '../../common/enums/lotto';
import { RegisterTicketResult } from '../../common/enums/results';
import { ManualEntryMessages, TicketResultMessages } from '../enums/messages';
import { Route } from '../../common/enums/routes';
import type { StackNavigation } from '../../common/types/navigation';
import { notify } from '../../common/lib/notify';
import type { Game } from '../../common/types/lotto';
import { fillMessage } from '../../common/lib/fillMessage';

export interface NumberKey {
  value: number;
  isSelected: boolean;
  isDimmed: boolean;
}

export interface ManualEntryView {
  headline: string;
  subline: string;
  tabs: { label: GameLabel; isActive: boolean; onSelect: () => void }[];
  canAddGame: boolean;
  slots: { index: number; value: number | null }[];
  modes: { mode: PickMode; isActive: boolean; onSelect: () => void }[];
  keys: NumberKey[];
  isSavable: boolean;
  saveLabel: string;
  onAddGame: () => void;
  onToggleNumber: (value: number) => void;
  onClearGame: () => void;
  onSave: () => void;
  onBack: () => void;
}

const ALL_NUMBERS: readonly number[] = Array.from(
  { length: MAX_NUMBER - MIN_NUMBER + 1 },
  (_, index) => MIN_NUMBER + index,
);

export function useManualEntry(): ManualEntryView {
  const navigation = useNavigation<StackNavigation>();
  const round = currentRound();
  const [games, setGames] = useState<Game[]>([{ label: GameLabel.A, mode: PickMode.AUTO, numbers: [] }]);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeGame = games[activeIndex];
  const isSavable = games.every(isCompleteGame);

  const updateActive = useCallback(
    (patch: Partial<Game>): void => {
      setGames(games.map((game, index) => (index === activeIndex ? { ...game, ...patch } : game)));
    },
    [activeIndex, games],
  );

  const save = useCallback(async (): Promise<void> => {
    const tickets = await loadTickets();
    const outcome = await registerManual(round, games, tickets);
    if (outcome.result === RegisterTicketResult.DUPLICATED) {
      notify.info(TicketResultMessages.DUPLICATED);
      return;
    }
    if (outcome.result !== RegisterTicketResult.OK) {
      notify.info(TicketResultMessages[outcome.result]);
      return;
    }
    notify.info(TicketResultMessages.SAVED);
    showInterstitialIfReady();
    navigation.replace(Route.HOME);
  }, [games, round, navigation]);

  const remaining = NUMBERS_PER_GAME - activeGame.numbers.length;

  return {
    headline: fillMessage(ManualEntryMessages.HEADLINE, { round }),
    subline: fillMessage(ManualEntryMessages.SUBLINE, {
      drawDate: formatDrawDate(round),
      numberCount: NUMBERS_PER_GAME,
    }),
    tabs: games.map((game, index) => ({
      label: game.label,
      isActive: index === activeIndex,
      onSelect: () => setActiveIndex(index),
    })),
    canAddGame: games.length < MAX_GAMES,
    slots: Array.from({ length: NUMBERS_PER_GAME }, (_, index) => ({
      index,
      value: activeGame.numbers[index] ?? null,
    })),
    modes: [PickMode.AUTO, PickMode.MANUAL, PickMode.SEMI_AUTO].map((mode) => ({
      mode,
      isActive: activeGame.mode === mode,
      onSelect: () => updateActive({ mode }),
    })),
    keys: ALL_NUMBERS.map((value) => {
      const isSelected = activeGame.numbers.includes(value);
      return { value, isSelected, isDimmed: !isSelected && remaining === 0 };
    }),
    isSavable,
    saveLabel: isSavable
      ? fillMessage(ManualEntryMessages.SAVE, { gameCount: games.length })
      : fillMessage(ManualEntryMessages.NEED_MORE_NUMBERS, { remaining }),
    onAddGame: () => {
      if (games.length >= MAX_GAMES) {
        notify.info(TicketResultMessages.TOO_MANY_GAMES);
        return;
      }
      setGames([...games, { label: GAME_LABELS[games.length], mode: PickMode.AUTO, numbers: [] }]);
      setActiveIndex(games.length);
    },
    onToggleNumber: (value: number) => {
      const isSelected = activeGame.numbers.includes(value);
      if (!isSelected && remaining === 0) {
        return;
      }
      const numbers = isSelected
        ? activeGame.numbers.filter((number) => number !== value)
        : [...activeGame.numbers, value].sort((left, right) => left - right);
      updateActive({ numbers });
    },
    onClearGame: () => updateActive({ numbers: [] }),
    onSave: () => {
      if (isSavable) void save();
    },
    onBack: () => navigation.goBack(),
  };
}
