import React from 'react';
import { ScrollView, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { NavBar } from '../../common/components/NavBar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCurrentTickets, type CurrentTicketsView } from '../hooks/useCurrentTickets';
import { useStyles } from '../../common/design/useStyles';
import { TicketCardList } from '../components/TicketCardList';
import { CurrentTicketsMessages } from '../enums/messages';
import { currentTicketsStyles } from './CurrentTickets.styles';
import { AdBanner } from '../../ads/AdBanner';
import { DrawNumbersCard } from '../../draw/components/DrawNumbersCard';
import { DrawStatus } from '../../common/enums/lotto';
import type { DrawState } from '../../common/types/lotto';

export default function CurrentTicketsScreen(): React.ReactElement {
  const view: CurrentTicketsView = useCurrentTickets();
  const styles = useStyles(currentTicketsStyles);
  const drawState: DrawState = view.drawState;

  return (
    <SafeAreaView style={styles.screen}>
      <NavBar title={view.title} onBack={view.onBack} />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <AppText style={styles.roundLine}>{view.roundLabel}</AppText>
          <AppText style={styles.drawLine}>{view.drawLine}</AppText>
        </View>

        {drawState.status === DrawStatus.DRAWN && (
          <DrawNumbersCard draw={drawState.draw} spacing={styles.drawCardSpacing} />
        )}
        {view.errorMessage !== '' && <AppText style={styles.errorText}>{view.errorMessage}</AppText>}

        <TicketCardList cards={view.cards} onOpenTicket={view.onOpenTicket} />
        {view.isEmpty && <AppText style={styles.emptyText}>{CurrentTicketsMessages.NO_TICKET}</AppText>}
      </ScrollView>

      <AdBanner />
    </SafeAreaView>
  );
}
