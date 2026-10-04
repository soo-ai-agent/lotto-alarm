import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useHistory } from '../hooks/useHistory';
import { useStyles } from '../../common/design/useStyles';
import { historyStyles } from './History.styles';
import HistoryFilterChips from '../components/HistoryFilterChips';
import { AdBanner } from '../../ads/AdBanner';
import { ListStatus } from '../../common/enums/results';
import { HistoryFilter } from '../enums/history';
import { HistoryMessages } from '../enums/messages';

export default function HistoryScreen(): React.ReactElement {
  const view = useHistory();
  const styles = useStyles(historyStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
        <Text style={styles.navTitle}>{HistoryMessages.TITLE}</Text>
      </View>

      {view.withTicketCount > 0 && (
        <HistoryFilterChips
          filter={view.filter}
          withTicketCount={view.withTicketCount}
          onChange={view.onChangeFilter}
        />
      )}

      {view.state.status === ListStatus.OK && (
        <ScrollView contentContainerStyle={styles.scroll}>
          {view.state.items.map((section) => (
            <View key={section.title}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.rows.map((row) => (
                <Pressable key={row.round} onPress={row.onOpen} style={styles.row(row.hasTicket)}>
                  <View style={styles.rowMain}>
                    <Text style={styles.round}>{row.roundLabel}</Text>
                    <Text style={styles.meta}>{row.meta}</Text>
                  </View>
                  {row.summary !== '' && (
                    <Text style={styles.summary(row.isHighlighted, row.hasPrize)}>{row.summary}</Text>
                  )}
                  <Text style={styles.chevron}>›</Text>
                </Pressable>
              ))}
            </View>
          ))}
        </ScrollView>
      )}

      {view.state.status === ListStatus.ERROR && (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>{view.state.message}</Text>
        </View>
      )}

      {view.state.status === ListStatus.EMPTY && (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>
            {view.filter === HistoryFilter.WITH_TICKET ? HistoryMessages.EMPTY_WITH_TICKET : HistoryMessages.EMPTY}
          </Text>
        </View>
      )}

      <AdBanner />
    </SafeAreaView>
  );
}
