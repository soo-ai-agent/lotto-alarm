import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { purchasedTicketsStyles } from './PurchasedTickets.styles';
import { TicketCardList } from '../../ticket/components/TicketCardList';
import { HomeMessages } from '../enums/messages';
import type { PurchasedTicketsView } from '../hooks/useHome';

export function PurchasedTickets({
  cards, countLabel, moreGamesLabel, onOpenTicket, onOpenAll,
}: PurchasedTicketsView): React.ReactElement {
  const styles = useStyles(purchasedTicketsStyles);

  return (
    <>
      <View style={styles.purchasedTicketsHeader}>
        <AppText style={styles.purchasedTicketsLabel}>{HomeMessages.PURCHASED_TICKETS}</AppText>
        {countLabel !== '' && <AppText style={styles.ticketCount}>{countLabel}</AppText>}
      </View>
      <TicketCardList cards={cards} onOpenTicket={onOpenTicket} />
      {moreGamesLabel !== '' && (
        <Pressable onPress={onOpenAll} style={styles.moreGamesButton}>
          <AppText style={styles.moreGamesLabel}>{moreGamesLabel}</AppText>
          <AppText style={styles.moreGamesChevron}>›</AppText>
        </Pressable>
      )}
    </>
  );
}
