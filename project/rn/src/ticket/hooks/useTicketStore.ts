import { useCallback, useState } from 'react';
import { loadTickets } from '../services/ticketService';
import type { Ticket } from '../../common/types/lotto';

export interface TicketStore {
  tickets: Ticket[];
  load: () => Promise<Ticket[]>;
}

export function useTicketStore(): TicketStore {
  const [tickets, setTickets] = useState<Ticket[]>([]);

  const load = useCallback(async (): Promise<Ticket[]> => {
    const loaded: Ticket[] = await loadTickets();
    setTickets(loaded);
    return loaded;
  }, []);

  return { tickets, load };
}
