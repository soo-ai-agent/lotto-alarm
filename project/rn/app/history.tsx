import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ListStatus, useHistory } from '../src/hooks/useHistory';
import { useTheme } from '../src/design/useTheme';
import { historyStyles } from '../src/components/history/History.styles';
import { AdBanner } from '../src/ads/AdBanner';

const SCREEN_TITLE = '이전 회차';
const EMPTY_TEXT = '지난 회차 기록이 없어요';

export default function HistoryScreen(): React.ReactElement {
  const view = useHistory();
  const styles = historyStyles(useTheme());

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
        <Text style={styles.navTitle}>{SCREEN_TITLE}</Text>
      </View>

      {view.state.status === ListStatus.OK ? (
        <ScrollView contentContainerStyle={styles.scroll}>
          {view.state.items.map((section) => (
            <View key={section.title}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              {section.rows.map((row) => (
                <Pressable key={row.id} onPress={row.onOpen} style={styles.row}>
                  <View style={styles.rowMain}>
                    <Text style={styles.round}>{row.round}회</Text>
                    <Text style={styles.meta}>{row.meta}</Text>
                  </View>
                  <Text style={styles.summary(row.isHighlighted, row.hasPrize)}>{row.summary}</Text>
                  <Text style={styles.chevron}>›</Text>
                </Pressable>
              ))}
            </View>
          ))}
        </ScrollView>
      ) : (
        <View style={styles.emptyBox}>
          <Text style={styles.emptyText}>{EMPTY_TEXT}</Text>
        </View>
      )}

      <AdBanner />
    </SafeAreaView>
  );
}
