import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { NavBar } from '../../common/components/NavBar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTicketDetail, type TicketDetailView } from '../hooks/useTicketDetail';
import type { TicketDetailContent } from '../lib/ticketDetail';
import { useStyles } from '../../common/design/useStyles';
import { ticketDetailStyles } from './TicketDetail.styles';
import { AdBanner } from '../../ads/AdBanner';
import { DrawNumbersCard } from '../../draw/components/DrawNumbersCard';
import { TicketDeleteSheet } from '../components/TicketDeleteSheet';
import { TicketCard } from '../components/TicketCard';
import { TicketDetailMessages } from '../enums/messages';
import { TicketDetailKind } from '../enums/ticketDetail';

export default function TicketDetailScreen(): React.ReactElement {
  const view: TicketDetailView = useTicketDetail();
  const styles = useStyles(ticketDetailStyles);
  const content: TicketDetailContent = view.content;

  return (
    <SafeAreaView style={styles.screen}>
      <NavBar title="" onBack={view.onBack} />

      {content.kind !== TicketDetailKind.EMPTY && (
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <AppText style={styles.roundLine}>{content.roundLine}</AppText>
            <AppText style={styles.headline}>{content.headline}</AppText>
          </View>

          {content.kind === TicketDetailKind.DRAWN && (
            <DrawNumbersCard draw={content.draw} spacing={styles.drawCardSpacing} />
          )}

          <TicketCard card={content.card} />

          <View style={styles.deleteWrap}>
            <Pressable onPress={view.onAskDelete} style={styles.deleteButton}>
              <AppText style={styles.deleteLabel}>{TicketDetailMessages.DELETE}</AppText>
            </Pressable>
          </View>
        </ScrollView>
      )}

      <AdBanner />

      <TicketDeleteSheet
        isVisible={view.isDeleteSheetOpen}
        onCancel={view.onCancelDelete}
        onConfirm={view.onConfirmDelete}
      />
    </SafeAreaView>
  );
}
