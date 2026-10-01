import React from 'react';
import { Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHome } from '../hooks/useHome';
import { useStyles } from '../../common/design/useStyles';
import { homeStyles } from './Home.styles';
import { AppLogo } from '../components/AppLogo';
import { SettingsButton } from '../components/SettingsButton';
import { HomeHero } from '../components/HomeHero';
import { InlineRetryError } from '../components/InlineRetryError';
import { PurchasedTickets } from '../components/PurchasedTickets';
import { EmptyTicketArt } from '../components/EmptyTicketArt';
import { Celebration } from '../../draw/components/Celebration';
import { DrawAlertCard } from '../../draw/components/DrawAlertCard';
import { AdBanner } from '../../ads/AdBanner';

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
          <View style={styles.header}>
            <AppLogo />
            <SettingsButton onPress={view.onOpenSettings} />
          </View>

          <HomeHero
            isEmpty={view.isEmpty}
            statusLabel={view.statusLabel}
            headline={view.headline}
            subline={view.subline}
            currentStatus={view.currentStatus}
            onOpenHistory={view.onOpenHistory}
          />

          {view.inlineErrorMessage !== null && (
            <InlineRetryError message={view.inlineErrorMessage} onRetry={view.onRetry} />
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
            <PurchasedTickets
              tickets={view.currentTickets}
              draw={view.currentDraw}
              status={view.currentStatus}
              countLabel={view.currentTicketCountLabel}
              moreGamesLabel={view.moreGamesLabel}
              onOpenTicket={view.onOpenTicket}
              onOpenAll={view.onOpenCurrentTickets}
            />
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
