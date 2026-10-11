import { useState } from 'react';
import { removeTicket } from '../services/ticketService';
import { TicketResultMessages } from '../enums/messages';
import { notify } from '../../common/lib/notify';

export interface TicketDeleteView {
  isSheetOpen: boolean;
  /** 지울 용지를 정해 확인 시트를 연다 — 홈은 넘겨 보는 용지마다 버튼이 있어 어느 용지인지 함께 받는다 */
  onAsk: (ticketId: string) => void;
  onCancel: () => void;
  onConfirm: () => void;
}

export function useTicketDelete(onDeleted: () => void): TicketDeleteView {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [targetId, setTargetId] = useState('');

  const remove = async (): Promise<void> => {
    await removeTicket(targetId);
    setIsSheetOpen(false);
    notify.info(TicketResultMessages.DELETED);
    onDeleted();
  };

  return {
    isSheetOpen,
    onAsk: (ticketId: string) => {
      setTargetId(ticketId);
      setIsSheetOpen(true);
    },
    onCancel: () => setIsSheetOpen(false),
    onConfirm: () => void remove(),
  };
}
