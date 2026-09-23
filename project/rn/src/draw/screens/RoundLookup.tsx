import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Ball, BallRow } from '../../common/components/Ball';
import { useTheme } from '../../common/design/useTheme';
import { useRoundLookup } from '../hooks/useRoundLookup';
import { DrawResultMessages, RoundLookupMessages } from '../enums/messages';
import { roundLookupStyles } from './RoundLookup.styles';
import { AdBanner } from '../../ads/AdBanner';

export default function RoundLookupScreen(): React.ReactElement {
  const navigation = useNavigation();
  const rows = useRoundLookup();
  const styles = roundLookupStyles(useTheme());

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
        <Text style={styles.navTitle}>{RoundLookupMessages.TITLE}</Text>
      </View>
      <Text style={styles.guide}>{RoundLookupMessages.GUIDE}</Text>

      <ScrollView contentContainerStyle={styles.scroll}>
        {rows.map((row) => (
          <View key={row.round}>
            <Pressable onPress={row.onToggle} style={styles.row(row.isOpen)}>
              <View style={styles.rowHead}>
                <Text style={styles.round}>{`${row.round}회`}</Text>
                <Text style={styles.dateLine}>{row.dateLine}</Text>
                <Text style={styles.chevron(row.isOpen)}>›</Text>
              </View>

              {row.isOpen && (
                <View style={styles.body}>
                  {row.isChecking && <Text style={styles.statusText}>{DrawResultMessages.CHECKING}</Text>}
                  {row.errorMessage !== '' && <Text style={styles.errorText}>{row.errorMessage}</Text>}
                  {row.draw !== null && (
                    <View style={styles.ballRow}>
                      <BallRow numbers={row.draw.numbers} size={styles.ballSize} gap={4} />
                      <Text style={styles.bonusMark}>+</Text>
                      <Ball value={row.draw.bonus} size={styles.ballSize} />
                    </View>
                  )}
                </View>
              )}
            </Pressable>
            <View style={styles.divider} />
          </View>
        ))}
      </ScrollView>

      <AdBanner />
    </SafeAreaView>
  );
}
