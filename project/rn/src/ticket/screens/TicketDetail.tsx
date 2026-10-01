import React from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTicketDetail } from '../hooks/useTicketDetail';
import { useStyles } from '../../common/design/useStyles';
import { ticketDetailStyles } from './TicketDetail.styles';
import { Ball, BallRow } from '../../common/components/Ball';
import { GameResult } from '../../draw/components/GameResult';
import { AdBanner } from '../../ads/AdBanner';
import { TicketDetailMessages } from '../enums/messages';
import { TicketDetailLineMessages } from '../enums/messages';
import { fillMessage } from '../../common/lib/fillMessage';

export default function TicketDetailScreen(): React.ReactElement {
  const view = useTicketDetail();
  const styles = useStyles(ticketDetailStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
      </View>

      {view.ticket !== null && (
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={styles.header}>
            <Text style={styles.roundLine}>{view.roundLine}</Text>
            <Text style={styles.headline}>{view.headline}</Text>
          </View>

          {view.draw !== null && (
            <View style={styles.drawCard}>
              <Text style={styles.drawCardLabel}>{TicketDetailMessages.DRAW_NUMBERS}</Text>
              <View style={styles.drawBallRow}>
                <BallRow numbers={view.draw.numbers} size={styles.heroBallSize} gap={3} />
                <Text style={styles.bonusMark}>+</Text>
                <Ball value={view.draw.bonus} size={styles.heroBallSize} />
              </View>
            </View>
          )}

          <Text style={styles.sectionLabel}>
            {fillMessage(TicketDetailLineMessages.MY_GAMES_COUNT, {
              label: TicketDetailMessages.MY_GAMES,
              count: String(view.rows.length),
            })}
          </Text>
          <View style={styles.gameList}>
            {view.rows.map((row) => (
              <View key={row.game.label} style={styles.gameRow}>
                <View style={styles.gameHeader}>
                  <Text style={styles.gameLabel}>
                    {row.game.label}
                    <Text style={styles.gameMode}> {row.game.mode}</Text>
                  </Text>
                  <GameResult status={row.status} rank={row.rank} prize={row.prize} isSingleLine />
                </View>
                <BallRow numbers={row.game.numbers} matched={row.matched} size={styles.detailBallSize} gap={5} />
              </View>
            ))}
          </View>

          <Text style={styles.registeredLine}>{view.registeredLine}</Text>

          <View style={styles.deleteWrap}>
            <Pressable onPress={view.onAskDelete} style={styles.deleteButton}>
              <Text style={styles.deleteLabel}>{TicketDetailMessages.DELETE}</Text>
            </Pressable>
          </View>
        </ScrollView>
      )}

      <AdBanner />

      <Modal visible={view.isDeleteSheetOpen} transparent animationType="slide">
        <View style={styles.overlay}>
          <View style={styles.sheet}>
            <Text style={styles.sheetTitle}>{TicketDetailMessages.DELETE_TITLE}</Text>
            <Text style={styles.sheetBody}>{TicketDetailMessages.DELETE_BODY}</Text>
            <View style={styles.sheetActions}>
              <Pressable onPress={view.onCancelDelete} style={styles.sheetCancel}>
                <Text style={styles.sheetCancelLabel}>{TicketDetailMessages.DELETE_CANCEL}</Text>
              </Pressable>
              <Pressable onPress={view.onConfirmDelete} style={styles.sheetConfirm}>
                <Text style={styles.sheetConfirmLabel}>{TicketDetailMessages.DELETE_CONFIRM}</Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
