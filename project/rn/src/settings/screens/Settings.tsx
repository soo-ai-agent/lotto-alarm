import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../hooks/useSettings';
import { useStyles } from '../../common/design/useStyles';
import { settingsStyles } from './Settings.styles';
import { SettingSwitchRow } from '../components/SettingSwitchRow';
import { TextSizeSegment } from '../components/TextSizeSegment';
import { DrawAlertMessages } from '../../draw/enums/messages';
import { SettingsMessages } from '../enums/messages';

export default function SettingsScreen(): React.ReactElement {
  const view = useSettings();
  const styles = useStyles(settingsStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
        <Text style={styles.navTitle}>{SettingsMessages.TITLE}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <SettingSwitchRow
          title={SettingsMessages.DRAW_ALERT}
          body={SettingsMessages.DRAW_ALERT_BODY}
          isOn={view.isAlertOn}
          onChange={view.onChangeAlert}
        />
        {view.isAlertDenied && (
          <Pressable onPress={view.onOpenDeviceSettings} style={styles.deniedRow}>
            <Text style={styles.deniedText}>{DrawAlertMessages.DENIED_GUIDE}</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        )}
        <View style={styles.divider} />

        <SettingSwitchRow
          title={SettingsMessages.DARK_MODE}
          body={null}
          isOn={view.isDarkMode}
          onChange={view.onChangeDarkMode}
        />
        <View style={styles.divider} />

        <TextSizeSegment options={view.textSizeOptions} />
        <View style={styles.divider} />

        <Pressable onPress={view.onOpenLicenses} accessibilityRole="button" style={styles.licenseRow}>
          <Text style={styles.licenseTitle}>{SettingsMessages.LICENSES}</Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
