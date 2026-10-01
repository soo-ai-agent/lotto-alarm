import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCurrentTickets } from '../hooks/useCurrentTickets';
import { useStyles } from '../../common/design/useStyles';
import { Ball, BallRow } from '../../common/components/Ball';
import { TicketGameList } from '../../home/components/TicketGameList';
import { CurrentTicketsMessages, TicketDetailMessages } from '../enums/messages';
import { currentTicketsStyles } from './CurrentTickets.styles';
import { AdBanner } from '../../ads/AdBanner';
import { CurrentTicketsTitleMessages } from '../enums/messages';
import { fillMessage } from '../../common/lib/fillMessage';

export default function CurrentTicketsScreen(): React.ReactElement {
  const view = useCurrentTickets();
  const styles = useStyles(currentTicketsStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
        <Text style={styles.navTitle}>{view.title}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.roundLine}>
            {fillMessage(CurrentTicketsTitleMessages.PAST_ROUND, { round: String(view.round) })}
          </Text>
          <Text style={styles.drawLine}>{view.drawLine}</Text>
        </View>

        {view.draw !== null && (
          <View style={styles.drawCard}>
            <Text style={styles.drawCardLabel}>{TicketDetailMessages.DRAW_NUMBERS}</Text>
            <View style={styles.drawBallRow}>
              <BallRow numbers={view.draw.numbers} size={styles.drawBallSize} gap={3} />
              <Text style={styles.bonusMark}>+</Text>
              <Ball value={view.draw.bonus} size={styles.drawBallSize} />
            </View>
          </View>
        )}
        {view.errorMessage !== null && <Text style={styles.errorText}>{view.errorMessage}</Text>}

        {view.tickets.length > 0 ? (
          <TicketGameList
            tickets={view.tickets}
            draw={view.draw}
            status={view.status}
            onOpenTicket={view.onOpenTicket}
          />
        ) : (
          view.isReady && <Text style={styles.emptyText}>{CurrentTicketsMessages.NO_TICKET}</Text>
        )}
      </ScrollView>

      <AdBanner />
    </SafeAreaView>
  );
}
