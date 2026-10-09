import { useState } from 'react';
import { currentRound, formatDrawDate, formatMonthKey } from '../../common/lib/round';
import { listHistoryRounds, PICKABLE_ROUND_COUNT } from '../lib/roundList';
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

export function useRoundPicker(): { round: number; picker: RoundPickerView } {
  const [round, setRound] = useState(currentRound);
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
  for (const round of listHistoryRounds(currentRound(), [], PICKABLE_ROUND_COUNT)) {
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
