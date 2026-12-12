import { useState } from 'react';
import type { TicketCardView } from '../lib/ticketCards';

export interface TicketCarousel {
  selectedIndex: number;
  /** 옆으로 넘겨 멈춘 칸의 용지를 고른다 */
  onSwipeTo: (index: number) => void;
}

/**
 * 사용자가 넘겨 본 용지가 먼저고, 아직 안 넘겼거나 그 용지가 지워졌으면 preferredId(없으면 첫 장)를 보여 준다.
 * 용지는 비동기로 불러오므로 preferredId 를 첫 렌더 값으로 굳히지 않고 매번 본다
 */
export function useTicketCarousel(cards: TicketCardView[], preferredId: string): TicketCarousel {
  const [chosenId, setChosenId] = useState('');

  let selectedIndex: number = cards.findIndex((card) => card.id === chosenId);
  if (selectedIndex === -1) {
    selectedIndex = cards.findIndex((card) => card.id === preferredId);
  }
  if (selectedIndex === -1) {
    selectedIndex = 0;
  }

  return {
    selectedIndex,
    onSwipeTo: (index: number) => {
      const swiped: TicketCardView | undefined = cards[index];
      if (swiped !== undefined) {
        setChosenId(swiped.id);
      }
    },
  };
}
