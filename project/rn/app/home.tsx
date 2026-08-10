import React from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHome } from '../src/hooks/useHome';
import { useTheme } from '../src/design/useTheme';
import { homeStyles } from '../src/components/home/Home.styles';
import { PreviousDrawHero } from '../src/components/home/PreviousDrawHero';
import { TicketGameList } from '../src/components/home/TicketGameList';
import { EmptyTicketArt } from '../src/components/home/EmptyTicketArt';
import { CheckingSpinner } from '../src/components/home/CheckingSpinner';
import { Celebration } from '../src/components/celebration/Celebration';
import { AdBanner } from '../src/ads/AdBanner';
import { RoundCheckStatus } from '../src/enums/lotto';
import { DrawResultMessages, HomeMessages } from '../src/enums/messages';

export default function HomeScreen(): React.ReactElement {
  const view = useHome();
  const styles = homeStyles(useTheme());

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.screen}>
        <ScrollView
          contentContainerStyle={view.isEmpty ? styles.scrollEmpty : styles.scroll}
          refreshControl={<RefreshControl refreshing={view.isRefreshing} onRefresh={view.onRefresh} />}
        >
          {view.previousDraw !== null && (
            <PreviousDrawHero
              round={view.previousDraw.round}
              drawDate={view.previousDraw.drawDate}
              draw={view.previousDraw.draw}
            />
          )}

          <View style={styles.hero}>
            <View style={styles.currentHeader}>
              <View style={styles.currentHeaderLeft}>
                <Text style={styles.currentLabel}>{HomeMessages.CURRENT_ROUND}</Text>
                {!view.isEmpty && <Text style={styles.statusChip}>{view.statusLabel}</Text>}
              </View>
              {view.previousTicketCount > 0 && (
                <Pressable onPress={view.onOpenHistory} style={styles.historyChip}>
                  <Text style={styles.historyChipLabel}>{HomeMessages.OPEN_HISTORY}</Text>
                  <Text style={styles.chevron}>›</Text>
                </Pressable>
              )}
            </View>
            <Text style={styles.headline}>{view.headline}</Text>
            <View style={styles.sublineRow}>
              <Text style={styles.subline}>{view.subline}</Text>
              {view.currentStatus === RoundCheckStatus.CHECKING && <CheckingSpinner />}
            </View>
          </View>

          {view.inlineErrorMessage !== null && (
            <Pressable onPress={view.onRetry} style={styles.inlineError}>
              <Text style={styles.inlineErrorText}>{view.inlineErrorMessage}</Text>
              <Text style={styles.inlineErrorAction}>{DrawResultMessages.RETRY}</Text>
            </Pressable>
          )}

          {view.isReady && view.isEmpty && <EmptyTicketArt />}

          {view.currentTickets.length > 0 && (
            <>
              <View style={styles.myNumbersHeader}>
                <Text style={styles.myNumbersLabel}>{HomeMessages.MY_NUMBERS}</Text>
                {view.currentTicketCountLabel !== null && (
                  <Text style={styles.ticketCount}>{view.currentTicketCountLabel}</Text>
                )}
              </View>
              <TicketGameList
                tickets={view.currentTickets}
                draw={view.currentDraw}
                status={view.currentStatus}
                onOpenTicket={view.onOpenTicket}
              />
            </>
          )}
        </ScrollView>

        <Pressable onPress={view.onOpenScan} style={styles.ctaWrap}>
          <View style={styles.cta}>
            <Text style={styles.ctaLabel}>{view.scanCtaLabel}</Text>
          </View>
        </Pressable>

        <View style={styles.adSlot}>
          <AdBanner />
        </View>
      </SafeAreaView>

      {/* 안전영역 밖까지 덮도록 SafeAreaView 형제로 둔다 */}
      {view.celebration !== null && (
        <Celebration celebration={view.celebration} onDismiss={view.onDismissCelebration} />
      )}
    </View>
  );
}
