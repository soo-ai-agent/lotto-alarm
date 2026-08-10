import React from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTicketDetail } from '../../src/hooks/useTicketDetail';
import { useTheme } from '../../src/design/useTheme';
import { ticketDetailStyles } from '../../src/components/ticket/TicketDetail.styles';
import { Ball, BallRow } from '../../src/components/ball/Ball';
import { GameResult } from '../../src/components/game/GameResult';
import { AdBanner } from '../../src/ads/AdBanner';
import { TicketDetailMessages } from '../../src/enums/messages';

export default function TicketDetailScreen(): React.ReactElement {
  const view = useTicketDetail();
  const styles = ticketDetailStyles(useTheme());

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
                <BallRow numbers={view.draw.numbers} size={styles.heroBallSize} />
                <Text style={styles.bonusMark}>+</Text>
                <Ball value={view.draw.bonus} size={styles.heroBallSize} />
              </View>
            </View>
          )}

          <Text style={styles.sectionLabel}>내 게임 {view.rows.length}개</Text>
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
                <BallRow numbers={row.game.numbers} matched={row.matched} size={styles.detailBallSize} />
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
