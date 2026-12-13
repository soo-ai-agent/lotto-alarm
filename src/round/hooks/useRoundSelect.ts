import { useState } from 'react';
import { formatDrawDateDots } from '../../common/lib/round';
import { ROUND_PAGE_SIZE } from '../../common/lib/roundList';
import { fillMessage } from '../../common/lib/fillMessage';
import { onlyWithTicket, toRoundRows, type RoundRowView } from '../lib/roundRows';
import { RoundFilter } from '../enums/roundFilter';
import { RoundFilterMessages, RoundNavMessages } from '../enums/messages';
import type { DrawByRound, Ticket } from '../../common/types/lotto';
import type { SelectOption } from '../../common/types/selectOption';

/** 이번 회차를 보고 있으면 회차가 넘어가도(일요일 새벽 판매 개시) 따라간다 — 고른 회차는 그대로 둔다 */
type RoundChoiceState = { isCurrent: true } | { isCurrent: false; round: number };

/** 회차 이동 줄 — ‹ 1253회차 (2026.12.05.) ⌄ › */
export interface RoundNavView {
  roundLabel: string;
  dateLabel: string;
  canGoPrevious: boolean;
  canGoNext: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onOpenSheet: () => void;
}

export interface RoundSelectSheetView {
  isVisible: boolean;
  rows: RoundRowView[];
  filterTabs: SelectOption[];
  onLoadMore: () => void;
  onClose: () => void;
}

export interface RoundSelect {
  selectedRound: number;
  isCurrentRound: boolean;
  nav: RoundNavView;
  sheet: RoundSelectSheetView;
}

export function useRoundSelect(
  tickets: Ticket[],
  draws: DrawByRound,
  currentRound: number,
  initialRound: number,
): RoundSelect {
  const [choice, setChoice] = useState<RoundChoiceState>(toChoice(initialRound, currentRound));
  // 화면이 열린 채 딥링크로 다른 회차가 들어오면 그 회차로 바꾼다
  const [appliedInitialRound, setAppliedInitialRound] = useState(initialRound);
  if (initialRound !== appliedInitialRound) {
    setAppliedInitialRound(initialRound);
    setChoice(toChoice(initialRound, currentRound));
  }
  const [isVisible, setIsVisible] = useState(false);
  const [filter, setFilter] = useState(RoundFilter.ALL);
  const [roundCount, setRoundCount] = useState(ROUND_PAGE_SIZE);

  let selectedRound: number = currentRound;
  if (!choice.isCurrent) {
    selectedRound = choice.round;
  }
  const select = (round: number): void => {
    setChoice(toChoice(round, currentRound));
    setIsVisible(false);
  };

  let rows: RoundRowView[] = [];
  if (isVisible) {
    rows = toRoundRows({ tickets, draws }, currentRound, roundCount, { selectedRound, select });
  }
  if (filter === RoundFilter.WITH_TICKET) {
    rows = onlyWithTicket(rows);
  }
  const filterTabs: SelectOption[] = [];
  for (const candidate of Object.values(RoundFilter)) {
    filterTabs.push({
      key: candidate, label: RoundFilterMessages[candidate], isSelected: candidate === filter,
      onSelect: () => setFilter(candidate),
    });
  }
  // 용지를 등록한 회차는 처음부터 전부 들어 있다 — 더 싣는 것은 전체 목록뿐이다
  const canLoadMore: boolean = filter === RoundFilter.ALL && roundCount < currentRound;

  return {
    selectedRound,
    isCurrentRound: choice.isCurrent,
    nav: {
      roundLabel: fillMessage(RoundNavMessages.ROUND, { round: selectedRound }),
      dateLabel: fillMessage(RoundNavMessages.DRAW_DATE, { drawDate: formatDrawDateDots(selectedRound) }),
      canGoPrevious: selectedRound > 1,
      canGoNext: selectedRound < currentRound,
      onPrevious: () => setChoice(toChoice(selectedRound - 1, currentRound)),
      onNext: () => setChoice(toChoice(selectedRound + 1, currentRound)),
      onOpenSheet: () => setIsVisible(true),
    },
    sheet: {
      isVisible,
      rows,
      filterTabs,
      onLoadMore: () => {
        if (canLoadMore) {
          setRoundCount(roundCount + ROUND_PAGE_SIZE);
        }
      },
      onClose: () => setIsVisible(false),
    },
  };
}

function toChoice(round: number, currentRound: number): RoundChoiceState {
  if (round === currentRound) {
    return { isCurrent: true };
  }
  return { isCurrent: false, round };
}
