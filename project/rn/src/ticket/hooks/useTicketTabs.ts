import { useState } from 'react';
import { fillMessage } from '../../common/lib/fillMessage';
import { TicketCardMessages } from '../enums/messages';
import type { TicketCardView } from '../lib/ticketCards';

export interface TicketTab {
  id: string;
  label: string;
  isSelected: boolean;
  onSelect: () => void;
}

export interface TicketTabsView {
  /** 용지가 한 장 이하면 고를 것이 없어 빈 목록 */
  tabs: TicketTab[];
  /** 고른 용지 한 장. 용지가 없으면 빈 목록 */
  selectedCards: TicketCardView[];
  /** 용지가 없으면 빈 문자열 */
  selectedId: string;
  selectedIndex: number;
  /** 가로로 밀어 멈춘 칸의 용지를 고른다 */
  onSwipeTo: (index: number) => void;
}

/**
 * 사용자가 고른 탭이 먼저고, 아직 안 골랐거나 고른 용지가 지워졌으면 preferredId(없으면 첫 용지)를 보여 준다.
 * 용지는 비동기로 불러오므로 preferredId 를 첫 렌더 값으로 굳히지 않고 매번 본다
 */
export function useTicketTabs(cards: TicketCardView[], preferredId: string): TicketTabsView {
  const [chosenId, setChosenId] = useState('');

  let selectedIndex: number = cards.findIndex((card) => card.id === chosenId);
  if (selectedIndex === -1) {
    selectedIndex = cards.findIndex((card) => card.id === preferredId);
  }
  if (selectedIndex === -1) {
    selectedIndex = 0;
  }
  const selectedCards: TicketCardView[] = cards.slice(selectedIndex, selectedIndex + 1);

  const tabs: TicketTab[] = [];
  if (cards.length > 1) {
    for (const [index, card] of cards.entries()) {
      tabs.push({
        id: card.id,
        label: fillMessage(TicketCardMessages.TICKET_TAB, { order: index + 1 }),
        isSelected: index === selectedIndex,
        onSelect: () => setChosenId(card.id),
      });
    }
  }
  let selectedId: string = '';
  if (selectedCards.length > 0) {
    selectedId = selectedCards[0].id;
  }
  const onSwipeTo = (index: number): void => {
    const swiped: TicketCardView | undefined = cards[index];
    if (swiped !== undefined) {
      setChosenId(swiped.id);
    }
  };
  return { tabs, selectedCards, selectedId, selectedIndex, onSwipeTo };
}
