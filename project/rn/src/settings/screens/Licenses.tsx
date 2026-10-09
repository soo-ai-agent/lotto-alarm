import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { NavBar } from '../../common/components/NavBar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLicenses } from '../hooks/useLicenses';
import type { LicensesView } from '../hooks/useLicenses';
import { useStyles } from '../../common/design/useStyles';
import { licensesStyles } from './Licenses.styles';
import { LicensesMessages } from '../enums/messages';

export default function LicensesScreen(): React.ReactElement {
  const view: LicensesView = useLicenses();
  const styles = useStyles(licensesStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <NavBar title={LicensesMessages.TITLE} onBack={view.onBack} />

      <ScrollView contentContainerStyle={styles.scroll}>
        <AppText style={styles.intro}>{LicensesMessages.BODY}</AppText>
        {view.rows.map((row) => (
          <View key={row.name}>
            <Pressable
              onPress={row.onToggle}
              accessibilityRole="button"
              accessibilityState={{ expanded: row.isExpanded }}
              style={styles.row}
            >
              <View style={styles.rowText}>
                <AppText style={styles.name}>{row.name}</AppText>
                <AppText style={styles.license}>{row.summary}</AppText>
              </View>
              <AppText style={styles.chevron}>{row.isExpanded ? '⌃' : '⌄'}</AppText>
            </Pressable>
            {row.isExpanded && <AppText style={styles.licenseText}>{row.text}</AppText>}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
