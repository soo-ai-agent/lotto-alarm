import React from 'react';
import { FlatList, Pressable, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AppText } from '../../common/components/AppText';
import { Icon } from '../../common/components/Icon';
import { NavBar } from '../../common/components/NavBar';
import { useStyles } from '../../common/design/useStyles';
import { IconName } from '../../common/enums/icon';
import { useLicenses, type LicenseRow, type LicensesView } from '../hooks/useLicenses';
import { licensesStyles } from './Licenses.styles';
import { LicensesMessages } from '../enums/messages';

export default function LicensesScreen(): React.ReactElement {
  const view: LicensesView = useLicenses();
  const styles = useStyles(licensesStyles);

  const renderRow = ({ item: row }: { item: LicenseRow }) => (
    <View style={styles.item}>
      <Pressable onPress={row.onToggle} accessibilityRole="button" aria-expanded={row.isExpanded} style={styles.row}>
        <AppText style={styles.name}>{row.name}</AppText>
        <View style={styles.license}>
          <AppText style={styles.licenseName}>{row.license}</AppText>
          <Icon name={IconName.CHEVRON_DOWN} size={styles.toggleIconSize} color={styles.toggleIconColor} />
        </View>
      </Pressable>
      {row.isExpanded && (
        <View style={styles.detail}>
          <AppText style={styles.detailText}>{row.versionLabel}</AppText>
          <AppText style={styles.detailText}>{row.text}</AppText>
        </View>
      )}
    </View>
  );

  return (
    <SafeAreaView style={styles.screen}>
      <NavBar title={LicensesMessages.TITLE} onBack={view.onBack} />
      <FlatList
        data={view.rows}
        keyExtractor={(row) => row.name}
        renderItem={renderRow}
        contentContainerStyle={styles.list}
      />
    </SafeAreaView>
  );
}
