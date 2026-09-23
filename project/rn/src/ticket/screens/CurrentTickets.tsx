import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCurrentTickets } from '../hooks/useCurrentTickets';
import { useTheme } from '../../common/design/useTheme';
import { TicketGameList } from '../../home/components/TicketGameList';
import { CurrentTicketsMessages, HistoryMessages } from '../enums/messages';
import { currentTicketsStyles } from './CurrentTickets.styles';
import { AdBanner } from '../../ads/AdBanner';

export default function CurrentTicketsScreen(): React.ReactElement {
  const view = useCurrentTickets();
  const styles = currentTicketsStyles(useTheme());

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
        <Text style={styles.navTitle}>{CurrentTicketsMessages.TITLE}</Text>
      </View>

      <View style={styles.header}>
        <Text style={styles.roundLine}>{`${view.round}회`}</Text>
        <Text style={styles.drawLine}>{view.drawLine}</Text>
      </View>

      {view.tickets.length > 0 ? (
        <ScrollView contentContainerStyle={styles.scroll}>
          <TicketGameList
            tickets={view.tickets}
            draw={view.draw}
            status={view.status}
            onOpenTicket={view.onOpenTicket}
          />
        </ScrollView>
      ) : (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>{HistoryMessages.EMPTY}</Text>
        </View>
      )}

      <AdBanner />
    </SafeAreaView>
  );
}
