import React from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { NavBar } from '../../common/components/NavBar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLicenses } from '../hooks/useLicenses';
import type { LicenseRow, LicensesView } from '../hooks/useLicenses';
import { useStyles } from '../../common/design/useStyles';
import { licensesStyles } from './Licenses.styles';
import { LicensesMessages } from '../enums/messages';

export default function LicensesScreen(): React.ReactElement {
  const view: LicensesView = useLicenses();
  const styles = useStyles(licensesStyles);

  const renderRow = ({ item: row }: { item: LicenseRow }) => (
    <View>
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
  );

  return (
    <SafeAreaView style={styles.screen}>
      <NavBar title={LicensesMessages.TITLE} onBack={view.onBack} />

      <FlatList
        data={view.rows}
        keyExtractor={(row) => row.name}
        renderItem={renderRow}
        ListHeaderComponent={<AppText style={styles.intro}>{LicensesMessages.BODY}</AppText>}
        contentContainerStyle={styles.scroll}
      />
    </SafeAreaView>
  );
}
