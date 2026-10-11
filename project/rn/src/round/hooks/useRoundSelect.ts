import { useState } from 'react';
import { ROUND_PAGE_SIZE } from '../../common/lib/roundList';
import { countWithTicket, onlyWithTicket, toSections, type RoundSection } from '../lib/roundSections';
import { RoundFilter } from '../enums/roundFilter';
import type { DrawByRound, Ticket } from '../../common/types/lotto';

/** 이번 회차를 보고 있으면 회차가 넘어가도(일요일 새벽 판매 개시) 따라간다 — 고른 회차는 그대로 둔다 */
type RoundChoiceState = { isCurrent: true } | { isCurrent: false; round: number };

export interface RoundSelectSheetView {
  isVisible: boolean;
  sections: RoundSection[];
  filter: RoundFilter;
  /** 용지를 산 회차가 없으면 거를 것이 없어 0 — 칩 줄을 숨긴다 */
  withTicketCount: number;
  onChangeFilter: (filter: RoundFilter) => void;
  onLoadMore: () => void;
  onClose: () => void;
}

export interface RoundSelect {
  selectedRound: number;
  isCurrentRound: boolean;
  sheet: RoundSelectSheetView;
  onOpenSheet: () => void;
}

export function useRoundSelect(
  tickets: Ticket[],
  draws: DrawByRound,
  currentRound: number,
  initialRound: number,
): RoundSelect {
  const [choice, setChoice] = useState<RoundChoiceState>(toChoice(initialRound, currentRound));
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

  let sections: RoundSection[] = [];
  if (isVisible) {
    sections = toSections({ tickets, draws }, currentRound, roundCount, { selectedRound, select });
  }
  let shownSections: RoundSection[] = sections;
  if (filter === RoundFilter.WITH_TICKET) {
    shownSections = onlyWithTicket(sections);
  }
  const canLoadMore: boolean = filter === RoundFilter.ALL && roundCount < currentRound;
  return {
    selectedRound,
    isCurrentRound: choice.isCurrent,
    sheet: {
      isVisible,
      sections: shownSections,
      filter,
      withTicketCount: countWithTicket(sections),
      onChangeFilter: setFilter,
      onLoadMore: () => {
        if (canLoadMore) {
          setRoundCount(roundCount + ROUND_PAGE_SIZE);
        }
      },
      onClose: () => setIsVisible(false),
    },
    onOpenSheet: () => setIsVisible(true),
  };
}

function toChoice(round: number, currentRound: number): RoundChoiceState {
  if (round === currentRound) {
    return { isCurrent: true };
  }
  return { isCurrent: false, round };
}
