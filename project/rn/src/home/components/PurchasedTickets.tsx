import React from 'react';
import { ScrollView, View } from 'react-native';
import { useStyles } from '../../common/design/useStyles';
import { TicketTabs } from '../../ticket/components/TicketTabs';
import { TicketResultLines } from '../../ticket/components/TicketResultLines';
import { HomeTicketCard } from './HomeTicketCard';
import { purchasedTicketsStyles } from './PurchasedTickets.styles';
import type { PurchasedTicketsView } from '../hooks/usePurchasedTickets';

export function PurchasedTickets({
  ticketTabs, pagerRef, pager, pages, ticketDelete,
}: PurchasedTicketsView): React.ReactElement {
  const styles = useStyles(purchasedTicketsStyles);
  const hasTabs: boolean = ticketTabs.tabs.length > 0;

  const pageViews: React.ReactElement[] = [];
  for (const { card, result } of pages) {
    pageViews.push(
      <View key={card.id} style={styles.page(pager.pageWidth)}>
        <HomeTicketCard card={card} isUnderTabs={hasTabs} onAskDelete={() => ticketDelete.onAsk(card.id)} />
        <TicketResultLines result={result} />
      </View>,
    );
  }

  return (
    <View style={styles.section}>
      <TicketTabs tabs={ticketTabs.tabs} />
      <ScrollView
        ref={pagerRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentOffset={pager.initialOffset}
        onMomentumScrollEnd={pager.onMomentumScrollEnd}
        contentContainerStyle={styles.pagerContent}
      >
        {pageViews}
      </ScrollView>
    </View>
  );
}
