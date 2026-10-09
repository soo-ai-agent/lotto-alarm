import React from 'react';
import { SectionList, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { NavBar } from '../../common/components/NavBar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHistory, type HistoryView } from '../hooks/useHistory';
import { useStyles } from '../../common/design/useStyles';
import { historyStyles } from './History.styles';
import { HistoryFilterChips } from '../components/HistoryFilterChips';
import { HistoryRoundRow } from '../components/HistoryRoundRow';
import { AdBanner } from '../../ads/AdBanner';
import { ListStatus } from '../../common/enums/results';
import { HistoryMessages } from '../enums/messages';

export default function HistoryScreen(): React.ReactElement {
  const view: HistoryView = useHistory();
  const styles = useStyles(historyStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <NavBar title={HistoryMessages.TITLE} onBack={view.onBack} />

      {view.withTicketCount > 0 && (
        <HistoryFilterChips
          filter={view.filter}
          withTicketCount={view.withTicketCount}
          onChange={view.onChangeFilter}
        />
      )}

      {view.state.status === ListStatus.OK && (
        <SectionList
          sections={view.state.items}
          keyExtractor={(row) => String(row.round)}
          stickySectionHeadersEnabled={false}
          onEndReached={view.onLoadMore}
          onEndReachedThreshold={0.5}
          contentContainerStyle={styles.scroll}
          renderSectionHeader={({ section }) => <AppText style={styles.sectionTitle}>{section.title}</AppText>}
          renderItem={({ item: row }) => <HistoryRoundRow row={row} />}
        />
      )}

      {view.state.status === ListStatus.ERROR && (
        <View style={styles.emptyBox}>
          <AppText style={styles.emptyText}>{view.state.message}</AppText>
        </View>
      )}
      {view.state.status === ListStatus.EMPTY && (
        <View style={styles.emptyBox}>
          <AppText style={styles.emptyText}>{view.emptyMessage}</AppText>
        </View>
      )}

      <AdBanner />
    </SafeAreaView>
  );
}
