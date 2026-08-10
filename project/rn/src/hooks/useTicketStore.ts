import { useCallback, useState } from 'react';
import { loadTickets, removeTicket } from '../services/ticketService';
import type { Ticket } from '../types/lotto';

/** 티켓 목록 보관. 화면 상태는 전부 훅에 있다 */
export function useTicketStore() {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const load = useCallback(async (): Promise<Ticket[]> => {
    const loaded = await loadTickets();
    setTickets(loaded);
    return loaded;
  }, []);

  const replace = useCallback((next: Ticket[]): void => {
    setTickets(next);
  }, []);

  const remove = useCallback(async (id: string): Promise<void> => {
    setTickets(await removeTicket(id, tickets));
  }, [tickets]);

  return { tickets, load, replace, remove };
}
