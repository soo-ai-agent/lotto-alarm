import React from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHome } from '../src/hooks/useHome';
import { useTheme } from '../src/design/useTheme';
import { homeStyles } from '../src/components/home/Home.styles';
import { Ball, BallRow } from '../src/components/ball/Ball';
import { GameResult } from '../src/components/game/GameResult';
import { AdBanner } from '../src/ads/AdBanner';
import { judgeGame } from '../src/lib/lottoRules';
import { DrawResultMessages, EmptyStateMessages } from '../src/enums/messages';

const SCAN_CTA_LABEL = 'QR 스캔';
const PREVIOUS_ROUND_LABEL = '지난 회차 결과';
const CURRENT_ROUND_LABEL = '이번 회차';
const HISTORY_LABEL = '이전 회차 보기';
const MY_NUMBERS_LABEL = '내 번호';

export default function HomeScreen(): React.ReactElement {
  const view = useHome();
  const styles = homeStyles(useTheme());

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        contentContainerStyle={styles.scroll}
        refreshControl={<RefreshControl refreshing={view.isRefreshing} onRefresh={view.onRefresh} />}
      >
        {view.previousDraw !== null && (
          <>
            <View style={styles.hero}>
              <Text style={styles.sectionLabel}>{PREVIOUS_ROUND_LABEL}</Text>
              <Text style={styles.headline}>{view.previousDraw.round}회 당첨번호</Text>
              <Text style={styles.subline}>{view.previousDraw.drawDate} 토요일 추첨</Text>
              <View style={styles.heroBallRow}>
                <BallRow numbers={view.previousDraw.draw.numbers} size={styles.heroBallSize} />
                <Text style={styles.bonusMark}>+</Text>
                <Ball value={view.previousDraw.draw.bonus} size={styles.heroBallSize} />
              </View>
            </View>
            <View style={styles.band} />
          </>
        )}

        <View style={styles.hero}>
          <View style={styles.currentHeader}>
            <View style={styles.currentHeaderLeft}>
              <Text style={styles.currentLabel}>{CURRENT_ROUND_LABEL}</Text>
              <Text style={styles.statusChip}>{view.statusLabel}</Text>
            </View>
            <Pressable onPress={view.onOpenHistory} style={styles.historyChip}>
              <Text style={styles.historyChipLabel}>{HISTORY_LABEL}</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          </View>
          <Text style={styles.headline}>{view.headline}</Text>
          <Text style={styles.subline}>{view.currentDrawDateTime}</Text>
        </View>

        {view.inlineErrorMessage !== null && (
          <Pressable onPress={view.onRetry} style={styles.inlineError}>
            <Text style={styles.inlineErrorText}>{view.inlineErrorMessage}</Text>
            <Text style={styles.inlineErrorAction}>{DrawResultMessages.RETRY}</Text>
          </Pressable>
        )}

        {view.currentTickets.length > 0 ? (
          <>
            <View style={styles.myNumbersHeader}>
              <Text style={styles.myNumbersLabel}>{MY_NUMBERS_LABEL}</Text>
              {view.currentTicketCountLabel !== null && (
                <Text style={styles.ticketCount}>{view.currentTicketCountLabel}</Text>
              )}
            </View>
            {view.currentTickets.map((ticket, ticketIndex) => (
              <View key={ticket.id} style={styles.ticketBlock}>
                {ticketIndex > 0 && <View style={styles.ticketDivider} />}
                <Pressable onPress={() => view.onOpenTicket(ticket.id)} style={styles.gameList}>
                  {ticket.games.map((game) => {
                    const verdict = view.currentDraw === null ? null : judgeGame(game.numbers, view.currentDraw);
                    return (
                      <View key={game.label} style={styles.gameRow}>
                        <View style={styles.gameLabelBox}>
                          <Text style={styles.gameLabel}>{game.label}</Text>
                          <Text style={styles.gameMode}>{game.mode}</Text>
                        </View>
                        <BallRow numbers={game.numbers} />
                        <View style={styles.gameResultBox}>
                          <GameResult
                            status={view.currentStatus}
                            rank={verdict?.rank}
                            prize={verdict?.fixedPrize}
                          />
                        </View>
                      </View>
                    );
                  })}
                </Pressable>
              </View>
            ))}
          </>
        ) : (
          <Text style={styles.localOnly}>{EmptyStateMessages.LOCAL_ONLY}</Text>
        )}
      </ScrollView>

      <Pressable onPress={view.onOpenScan} style={styles.ctaWrap}>
        <View style={styles.cta}>
          <Text style={styles.ctaLabel}>{SCAN_CTA_LABEL}</Text>
        </View>
      </Pressable>

      <View style={styles.adSlot}>
        <AdBanner />
      </View>
    </SafeAreaView>
  );
}
