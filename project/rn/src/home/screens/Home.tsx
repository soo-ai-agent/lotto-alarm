import React from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHome } from '../hooks/useHome';
import { useStyles } from '../../common/design/useStyles';
import { homeStyles } from './Home.styles';
import { PreviousDrawHero } from '../components/PreviousDrawHero';
import { SettingsButton } from '../components/SettingsButton';
import { TicketGameList } from '../components/TicketGameList';
import { EmptyTicketArt } from '../components/EmptyTicketArt';
import { CheckingSpinner } from '../components/CheckingSpinner';
import { Celebration } from '../../draw/components/Celebration';
import { DrawAlertCard } from '../../draw/components/DrawAlertCard';
import { AdBanner } from '../../ads/AdBanner';
import { RoundCheckStatus } from '../../common/enums/lotto';
import { DrawResultMessages } from '../../draw/enums/messages';
import { HomeMessages } from '../enums/messages';

export default function HomeScreen(): React.ReactElement {
  const view = useHome();
  const styles = useStyles(homeStyles);

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.screen}>
        <ScrollView
          contentContainerStyle={view.isEmpty ? styles.scrollEmpty : styles.scroll}
          refreshControl={<RefreshControl refreshing={view.isRefreshing} onRefresh={view.onRefresh} />}
        >
          {view.previousDraw !== null ? (
            <PreviousDrawHero
              round={view.previousDraw.round}
              draw={view.previousDraw.draw}
              onOpenSettings={view.onOpenSettings}
            />
          ) : (
            // 추첨 직후처럼 지난 회차 줄이 없을 때도 설정 버튼은 같은 자리에 둔다
            <View style={styles.settingsOnlyRow}>
              <SettingsButton onPress={view.onOpenSettings} />
            </View>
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

          {view.isReady && (
            <DrawAlertCard
              permission={view.drawAlert.permission}
              isVisible={view.drawAlert.isRequestVisible}
              onAllow={view.drawAlert.onAllow}
              onDismiss={view.drawAlert.onDismiss}
              onOpenSettings={view.drawAlert.onOpenSettings}
            />
          )}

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
              {view.moreGamesLabel !== null && (
                <Pressable onPress={view.onOpenCurrentTickets} style={styles.moreGamesButton}>
                  <Text style={styles.moreGamesLabel}>{view.moreGamesLabel}</Text>
                  <Text style={styles.moreGamesChevron}>›</Text>
                </Pressable>
              )}
            </>
          )}
        </ScrollView>

        <Pressable onPress={view.onOpenScan} style={styles.ctaWrap}>
          <View style={styles.cta}>
            <Text style={styles.ctaLabel}>{view.scanCtaLabel}</Text>
          </View>
        </Pressable>

        <AdBanner />
      </SafeAreaView>

      {view.celebration !== null && (
        <Celebration celebration={view.celebration} onDismiss={view.onDismissCelebration} />
      )}
    </View>
  );
}
