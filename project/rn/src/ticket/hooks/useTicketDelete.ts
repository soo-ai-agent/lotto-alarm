import { useState } from 'react';
import { removeTicket } from '../services/ticketService';
import type { TicketCardView } from '../lib/ticketCards';

/** 시트가 닫혀 있으면 지울 용지가 없다 */
export type TicketDeleteState = { isOpen: false } | { isOpen: true; ticketId: string; title: string; meta: string };

export interface TicketDeleteView {
  state: TicketDeleteState;
  /** 지울 용지를 정해 확인 시트를 연다 — 홈은 넘겨 보는 용지마다 버튼이 있어 어느 용지인지 함께 받는다 */
  onAsk: (card: TicketCardView) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export function useTicketDelete(onDeleted: () => void): TicketDeleteView {
  const [state, setState] = useState<TicketDeleteState>({ isOpen: false });

  const remove = async (ticketId: string): Promise<void> => {
    await removeTicket(ticketId);
    setState({ isOpen: false });
    onDeleted();
  };

  return {
    state,
    onAsk: (card: TicketCardView) => {
      setState({ isOpen: true, ticketId: card.id, title: card.deleteTitle, meta: card.deleteMeta });
    },
    onCancel: () => setState({ isOpen: false }),
    onConfirm: () => {
      if (state.isOpen) {
        void remove(state.ticketId);
      }
    },
  };
}
