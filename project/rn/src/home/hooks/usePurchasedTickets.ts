import { toTicketCards, type TicketCardView } from '../../ticket/lib/ticketCards';
import { toTicketResult, type TicketResult } from '../../ticket/lib/ticketResult';
import { useTicketTabs, type TicketTabsView } from '../../ticket/hooks/useTicketTabs';
import { usePager, type PagerView } from '../../common/hooks/usePager';
import { useTicketDelete, type TicketDeleteView } from '../../ticket/hooks/useTicketDelete';
import { toBestTicketId } from '../lib/homeTickets';
import type { RefObject } from 'react';
import type { ScrollView } from 'react-native';
import type { DrawState, Ticket } from '../../common/types/lotto';

export interface PurchasedTicketPage {
  card: TicketCardView;
  /** 그 용지의 결과 문장과 지급기한 안내 */
  result: TicketResult;
}

export interface PurchasedTicketsView {
  ticketTabs: TicketTabsView;
  pagerRef: RefObject<ScrollView | null>;
  pager: PagerView;
  /** 용지 한 장 = 가로로 넘기는 한 칸 */
  pages: PurchasedTicketPage[];
  ticketDelete: TicketDeleteView;
}

/** 홈의 구매 용지 — 탭을 누르거나 가로로 밀어 한 장씩 넘기고, 카드 머리줄에서 지운다 */
export function usePurchasedTickets(
  tickets: Ticket[],
  drawState: DrawState,
  onDeleted: () => void,
  requestedTicketId: string,
): PurchasedTicketsView {
  const cards: TicketCardView[] = toTicketCards(tickets, drawState);
  // 스캔의 '기존 용지 보기' 가 넘긴 용지가 먼저, 없으면 가장 높은 등수에 당첨된 용지
  let preferredId: string = toBestTicketId(tickets, drawState);
  if (requestedTicketId !== '') {
    preferredId = requestedTicketId;
  }
  const ticketTabs: TicketTabsView = useTicketTabs(cards, preferredId);
  const { pagerRef, pager } = usePager(ticketTabs.selectedIndex, ticketTabs.onSwipeTo);
  const ticketDelete: TicketDeleteView = useTicketDelete(onDeleted);

  const pages: PurchasedTicketPage[] = [];
  for (const [index, ticket] of tickets.entries()) {
    pages.push({ card: cards[index], result: toTicketResult(ticket, drawState) });
  }
  return { ticketTabs, pagerRef, pager, pages, ticketDelete };
}
