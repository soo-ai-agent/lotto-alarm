import React from 'react';
import { View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { TicketCarousel } from '../../ticket/components/TicketCarousel';
import { EmptyTicketsMessages } from '../enums/messages';
import { myTicketsStyles } from './MyTickets.styles';
import type { MyTicketsView } from '../hooks/useMyTickets';

/** 홈의 내 용지 — 그 회차에 등록한 용지가 없으면 회색 면에 빈 상태만 그린다 */
export function MyTickets({
  title, wonLabel, emptyBody, cards, selectedIndex, pagerRef, pager, ticketDelete, payoutGuide,
}: MyTicketsView): React.ReactElement {
  const styles = useStyles(myTicketsStyles);

  if (cards.length === 0) {
    return (
      <View style={styles.empty}>
        <AppText style={styles.emptyTitle}>{EmptyTicketsMessages.TITLE}</AppText>
        {emptyBody !== '' && <AppText style={styles.emptyBody}>{emptyBody}</AppText>}
      </View>
    );
  }

  return (
    <View>
      <View style={styles.header}>
        <AppText style={styles.title}>{title}</AppText>
        {wonLabel !== '' && <View style={styles.wonBadge}><AppText style={styles.wonLabel}>{wonLabel}</AppText></View>}
      </View>
      <TicketCarousel
        cards={cards}
        selectedIndex={selectedIndex}
        pagerRef={pagerRef}
        pager={pager}
        onAskDelete={ticketDelete.onAsk}
        onOpenPayout={payoutGuide.onOpen}
      />
    </View>
  );
}
