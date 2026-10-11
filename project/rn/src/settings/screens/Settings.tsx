import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { NavBar } from '../../common/components/NavBar';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../hooks/useSettings';
import type { SettingsView } from '../hooks/useSettings';
import { useStyles } from '../../common/design/useStyles';
import { settingsStyles } from './Settings.styles';
import { SettingSwitchRow } from '../components/SettingSwitchRow';
import { TextSizeSegment } from '../components/TextSizeSegment';
import { DevTools } from '../components/DevTools';
import { Celebration } from '../../draw/components/Celebration';
import { DrawAlertMessages } from '../../alert/enums/messages';
import { SettingsMessages } from '../enums/messages';
import type { CelebrationState } from '../../common/types/lotto';

export default function SettingsScreen(): React.ReactElement {
  const view: SettingsView = useSettings();
  const styles = useStyles(settingsStyles);
  const celebrationState: CelebrationState = view.devTools.celebrationState;

  return (
    <View style={styles.screen}>
      <SafeAreaView style={styles.screen}>
        <NavBar title={SettingsMessages.TITLE} onBack={view.onBack} />

        <ScrollView contentContainerStyle={styles.scroll}>
          <SettingSwitchRow
            title={SettingsMessages.DRAW_ALERT}
            body={SettingsMessages.DRAW_ALERT_BODY}
            isOn={view.isAlertOn}
            onChange={view.onChangeAlert}
          />
          {view.isAlertDenied && (
            <Pressable onPress={view.onOpenDeviceSettings} style={styles.deniedRow}>
              <AppText style={styles.deniedText}>{DrawAlertMessages.DENIED_GUIDE}</AppText>
              <AppText style={styles.chevron}>›</AppText>
            </Pressable>
          )}
          <View style={styles.divider} />

          <SettingSwitchRow
            title={SettingsMessages.DARK_MODE}
            body=""
            isOn={view.isDarkMode}
            onChange={view.onChangeDarkMode}
          />
          <View style={styles.divider} />

          <TextSizeSegment options={view.textSizeOptions} />
          <View style={styles.divider} />

          <Pressable onPress={view.onOpenLicenses} accessibilityRole="button" style={styles.licenseRow}>
            <AppText style={styles.licenseTitle}>{SettingsMessages.LICENSES}</AppText>
            <AppText style={styles.chevron}>›</AppText>
          </Pressable>

          {view.isDevBuild && (
            <>
              <View style={styles.divider} />
              <DevTools {...view.devTools} />
            </>
          )}
        </ScrollView>
      </SafeAreaView>

      {celebrationState.isShown && (
        <Celebration celebration={celebrationState.celebration} onDismiss={view.devTools.onDismissCelebration} />
      )}
    </View>
  );
}
