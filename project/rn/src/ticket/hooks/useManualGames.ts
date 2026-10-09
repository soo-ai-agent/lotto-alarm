import { useState } from 'react';
import {
  GAME_LABELS, MAX_GAMES, MAX_NUMBER, MIN_NUMBER, NUMBERS_PER_GAME, isCompleteGame
} from '../../common/lib/lottoRules';
import { GameLabel, PickMode } from '../../common/enums/lotto';
import { TicketResultMessages } from '../enums/messages';
import { notify } from '../../common/lib/notify';
import type { Game } from '../../common/types/lotto';

export interface GameTab {
  label: GameLabel;
  isActive: boolean;
  onSelect: () => void;
}

export interface GameTabsView {
  tabs: GameTab[];
  canAddGame: boolean;
  canDeleteGame: boolean;
  onAddGame: () => void;
  onDeleteGame: () => void;
}

export interface PickedNumber {
  value: number;
  onRemove: () => void;
}

export interface NumberSlotsView {
  pickedNumbers: PickedNumber[];
  /** 아직 고르지 않은 칸의 자리. 고른 번호 뒤부터 6번째 칸까지 */
  emptyPositions: number[];
  onClear: () => void;
}

export interface PickModeChip {
  mode: PickMode;
  isActive: boolean;
  onSelect: () => void;
}

export interface NumberKey {
  value: number;
  isSelected: boolean;
  isDimmed: boolean;
}

export interface NumberPadView {
  keys: NumberKey[];
  onToggleNumber: (value: number) => void;
}

export interface ManualGamesView {
  games: Game[];
  isSavable: boolean;
  /** 지금 고르는 게임에 더 골라야 하는 번호 수 */
  remaining: number;
  gameTabs: GameTabsView;
  numberSlots: NumberSlotsView;
  pickModes: PickModeChip[];
  numberPad: NumberPadView;
}

const ALL_NUMBERS: readonly number[] = Array.from(
  { length: MAX_NUMBER - MIN_NUMBER + 1 },
  (_, index) => MIN_NUMBER + index,
);
const PICK_MODES: readonly PickMode[] = [PickMode.AUTO, PickMode.MANUAL, PickMode.SEMI_AUTO];

interface GameEntry {
  games: Game[];
  activeIndex: number;
}

export function useManualGames(): ManualGamesView {
  const [entry, setEntry] = useState<GameEntry>({
    games: [{ label: GameLabel.A, mode: PickMode.AUTO, numbers: [] }],
    activeIndex: 0,
  });
  const { games, activeIndex } = entry;
  const activeGame: Game = games[activeIndex];
  const remaining: number = NUMBERS_PER_GAME - activeGame.numbers.length;
  const updateActive = (patch: Partial<Game>): void => setEntry(withActivePatch(entry, patch));

  return {
    games,
    isSavable: games.every(isCompleteGame),
    remaining,
    gameTabs: {
      tabs: games.map((game, index) => ({
        label: game.label,
        isActive: index === activeIndex,
        onSelect: () => setEntry({ games, activeIndex: index }),
      })),
      canAddGame: games.length < MAX_GAMES,
      canDeleteGame: games.length > 1,
      onAddGame: () => {
        if (games.length >= MAX_GAMES) {
          notify.info(TicketResultMessages.TOO_MANY_GAMES);
          return;
        }
        setEntry(withNewGame(games));
      },
      onDeleteGame: () => setEntry(withoutActiveGame(entry)),
    },
    numberSlots: {
      pickedNumbers: activeGame.numbers.map((value) => ({
        value, onRemove: () => updateActive({ numbers: withoutNumber(activeGame.numbers, value) }),
      })),
      emptyPositions: Array.from({ length: remaining }, (_, offset) => activeGame.numbers.length + offset),
      onClear: () => updateActive({ numbers: [] }),
    },
    pickModes: PICK_MODES.map((mode) => ({
      mode, isActive: activeGame.mode === mode, onSelect: () => updateActive({ mode }),
    })),
    numberPad: {
      keys: ALL_NUMBERS.map((value) => {
        const isSelected: boolean = activeGame.numbers.includes(value);
        return { value, isSelected, isDimmed: !isSelected && remaining === 0 };
      }),
      onToggleNumber: (value: number) => setEntry(withToggledNumber(entry, value)),
    },
  };
}

function withActivePatch({ games, activeIndex }: GameEntry, patch: Partial<Game>): GameEntry {
  const patched: Game[] = games.map((game, index) => {
    if (index === activeIndex) {
      return { ...game, ...patch };
    }
    return game;
  });
  return { games: patched, activeIndex };
}

function withNewGame(games: Game[]): GameEntry {
  return {
    games: [...games, { label: GAME_LABELS[games.length], mode: PickMode.AUTO, numbers: [] }],
    activeIndex: games.length,
  };
}

/** 게임을 지운 뒤에도 A·B·C… 가 빈칸 없이 이어지게 이름을 다시 붙인다 */
function withoutActiveGame({ games, activeIndex }: GameEntry): GameEntry {
  const kept: Game[] = games.filter((_, index) => index !== activeIndex);
  const relabeled: Game[] = kept.map((game, index) => ({ ...game, label: GAME_LABELS[index] }));
  return { games: relabeled, activeIndex: Math.max(0, activeIndex - 1) };
}

function withToggledNumber(entry: GameEntry, value: number): GameEntry {
  const numbers: number[] = entry.games[entry.activeIndex].numbers;
  if (numbers.includes(value)) {
    return withActivePatch(entry, { numbers: withoutNumber(numbers, value) });
  }
  if (numbers.length === NUMBERS_PER_GAME) {
    return entry;
  }
  const sortedNumbers: number[] = [...numbers, value].sort((left, right) => left - right);
  const picked: GameEntry = withActivePatch(entry, { numbers: sortedNumbers });
  const isGameFilled: boolean = sortedNumbers.length === NUMBERS_PER_GAME;
  const nextGame: Game | undefined = entry.games[entry.activeIndex + 1];
  if (isGameFilled && nextGame !== undefined && !isCompleteGame(nextGame)) {
    return { games: picked.games, activeIndex: entry.activeIndex + 1 };
  }
  return picked;
}

function withoutNumber(numbers: number[], value: number): number[] {
  return numbers.filter((number) => number !== value);
}

