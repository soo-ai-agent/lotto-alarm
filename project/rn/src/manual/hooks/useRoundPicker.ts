import { useState } from 'react';
import { currentRound, formatDrawDate, formatMonthKey } from '../../common/lib/round';
import { listRounds, PICKABLE_ROUND_COUNT } from '../../common/lib/roundList';
import { fillMessage } from '../../common/lib/fillMessage';
import { LottoMessages } from '../../common/enums/messages';

export interface RoundOption {
  round: number;
  roundLabel: string;
  drawDate: string;
  isSelected: boolean;
  onSelect: () => void;
}

export interface RoundOptionSection {
  title: string;
  data: RoundOption[];
}

export interface RoundPickerView {
  isVisible: boolean;
  sections: RoundOptionSection[];
  onOpen: () => void;
  onClose: () => void;
}

/** initialRound — 홈에서 보고 있던 회차로 시작한다 */
export function useRoundPicker(initialRound: number): { round: number; picker: RoundPickerView } {
  const [round, setRound] = useState(initialRound);
  const [isVisible, setIsVisible] = useState(false);

  const select = (picked: number): void => {
    setRound(picked);
    setIsVisible(false);
  };

  let sections: RoundOptionSection[] = [];
  if (isVisible) {
    sections = toSections(round, select);
  }

  return {
    round,
    picker: {
      isVisible,
      sections,
      onOpen: () => setIsVisible(true),
      onClose: () => setIsVisible(false),
    },
  };
}

function toSections(selected: number, select: (round: number) => void): RoundOptionSection[] {
  const sections: RoundOptionSection[] = [];
  let currentSection: RoundOptionSection = { title: '', data: [] };
  for (const round of listRounds(currentRound(), [], PICKABLE_ROUND_COUNT)) {
    const title: string = formatMonthKey(round);
    const option: RoundOption = {
      round,
      roundLabel: fillMessage(LottoMessages.ROUND, { round }),
      drawDate: formatDrawDate(round),
      isSelected: round === selected,
      onSelect: () => select(round),
    };
    if (title !== currentSection.title) {
      currentSection = { title, data: [] };
      sections.push(currentSection);
    }
    currentSection.data.push(option);
  }
  return sections;
}
