import { useCallback, useState } from 'react';
import { loadTickets, removeTicket } from '../services/ticketService';
import type { Ticket } from '../../common/types/lotto';

export function useTicketStore() {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const load = useCallback(async (): Promise<Ticket[]> => {
    const loaded = await loadTickets();
    setTickets(loaded);
    return loaded;
  }, []);

  const remove = useCallback(async (id: string): Promise<void> => {
    setTickets(await removeTicket(id, tickets));
  }, [tickets]);

  return { tickets, load, remove };
}
