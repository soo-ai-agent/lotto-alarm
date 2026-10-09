import React from 'react';
import { Pressable } from 'react-native';
import { TicketCard } from './TicketCard';
import type { TicketCardView } from '../lib/ticketCards';

interface TicketCardListProps {
  cards: TicketCardView[];
  onOpenTicket: (id: string) => void;
}

export function TicketCardList({ cards, onOpenTicket }: TicketCardListProps): React.ReactElement {
  return (
    <>
      {cards.map((card) => (
        <Pressable key={card.id} onPress={() => onOpenTicket(card.id)}>
          <TicketCard card={card} />
        </Pressable>
      ))}
    </>
  );
}
