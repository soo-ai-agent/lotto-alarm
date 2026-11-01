import React from 'react';
import { Pressable, RefreshControl, ScrollView, useWindowDimensions, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHome, type HomeView } from '../hooks/useHome';
import { useStyles } from '../../common/design/useStyles';
import { homeStyles } from './Home.styles';
import { HomeHeader } from '../components/HomeHeader';
import { HomeHero } from '../components/HomeHero';
import { InlineRetryError } from '../components/InlineRetryError';
import { PurchasedTickets } from '../components/PurchasedTickets';
import { EmptyTicketArt } from '../components/EmptyTicketArt';
import { Celebration } from '../../draw/components/Celebration';
import { DrawAlertCard } from '../../alert/components/DrawAlertCard';
import { AdBanner } from '../../ads/AdBanner';
import { TicketDeleteSheet } from '../../ticket/components/TicketDeleteSheet';
import { DrawNumbersCard } from '../../draw/components/DrawNumbersCard';
import { RoundSelectSheet } from '../../round/components/RoundSelectSheet';

export default function HomeScreen(): React.ReactElement {
  const view: HomeView = useHome();
  const styles = useStyles(homeStyles);
  const isLargeSystemText = useWindowDimensions().fontScale >= 1.8;
  const scanAction = (
        <Pressable onPress={view.onOpenScan} style={styles.ctaWrap}>
          <View style={styles.cta}>
            <AppText style={styles.ctaLabel}>{view.scanCtaLabel}</AppText>
          </View>
        </Pressable>
  );

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.screen}>
        <ScrollView
          contentContainerStyle={view.isEmpty ? styles.scrollEmpty : styles.scroll}
          refreshControl={<RefreshControl refreshing={view.isRefreshing} onRefresh={view.onRefresh} />}
        >
          <HomeHeader onOpenSettings={view.onOpenSettings} />

          <HomeHero {...view.hero} />

          {view.drawnNumbers.map((draw) => (
            <DrawNumbersCard key={draw.round} draw={draw} spacing={styles.drawCardSpacing} />
          ))}

          {view.inlineErrorMessage !== '' && (
            <InlineRetryError message={view.inlineErrorMessage} onRetry={view.onRetry} />
          )}

          {view.isReady && view.isEmpty && <EmptyTicketArt />}

          {view.hasPurchasedTickets && <PurchasedTickets {...view.purchasedTickets} />}

          {view.isReady && <DrawAlertCard {...view.drawAlert} />}
          {isLargeSystemText && scanAction}
        </ScrollView>

        {!isLargeSystemText && scanAction}

        <AdBanner />
      </SafeAreaView>

      <RoundSelectSheet {...view.roundSelectSheet} />

      <TicketDeleteSheet
        isVisible={view.purchasedTickets.ticketDelete.isSheetOpen}
        onCancel={view.purchasedTickets.ticketDelete.onCancel}
        onConfirm={view.purchasedTickets.ticketDelete.onConfirm}
      />

      {view.celebrationState.isShown && (
        <Celebration celebration={view.celebrationState.celebration} onDismiss={view.onDismissCelebration} />
      )}
    </View>
  );
}
