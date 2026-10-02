import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLicenses } from '../hooks/useLicenses';
import { useStyles } from '../../common/design/useStyles';
import { licensesStyles } from './Licenses.styles';
import { LicensesMessages } from '../enums/messages';

export default function LicensesScreen(): React.ReactElement {
  const view = useLicenses();
  const styles = useStyles(licensesStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
        <Text style={styles.navTitle}>{LicensesMessages.TITLE}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <Text style={styles.intro}>{LicensesMessages.BODY}</Text>
        {view.rows.map((row) => (
          <Pressable
            key={row.name}
            onPress={row.onOpen}
            accessibilityRole="link"
            accessibilityLabel={row.name}
            style={styles.row}
          >
            <View style={styles.rowText}>
              <Text style={styles.name}>{row.name}</Text>
              <Text style={styles.license}>{row.license}</Text>
            </View>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
