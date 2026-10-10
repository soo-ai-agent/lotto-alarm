import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { purchasedTicketsStyles } from './PurchasedTickets.styles';
import { PurchasedTicketGroup } from './PurchasedTicketGroup';
import { HomeMessages } from '../enums/messages';
import type { PurchasedTicketsView } from '../hooks/useHome';

export function PurchasedTickets({
  summary, summaryDetail, groups, moreGamesLabel, onOpenTicket, onOpenAll,
}: PurchasedTicketsView): React.ReactElement {
  const styles = useStyles(purchasedTicketsStyles);

  const groupViews: React.ReactElement[] = [];
  for (const group of groups) {
    groupViews.push(<PurchasedTicketGroup key={group.id} group={group} onOpen={() => onOpenTicket(group.id)} />);
  }

  return (
    <>
      <AppText style={styles.purchasedTicketsLabel}>{HomeMessages.PURCHASED_TICKETS}</AppText>
      <View style={styles.card}>
        <Pressable onPress={onOpenAll} style={styles.summary}>
          <View style={styles.summaryText}>
            <AppText style={styles.summaryMain}>{summary}</AppText>
            <AppText style={styles.summaryDetail}>{summaryDetail}</AppText>
          </View>
          <AppText style={styles.chevron}>›</AppText>
        </Pressable>
        {groupViews}
      </View>
      {moreGamesLabel !== '' && (
        <Pressable onPress={onOpenAll} style={styles.moreGamesButton}>
          <AppText style={styles.moreGamesLabel}>{moreGamesLabel}</AppText>
          <AppText style={styles.moreGamesChevron}>›</AppText>
        </Pressable>
      )}
    </>
  );
}
