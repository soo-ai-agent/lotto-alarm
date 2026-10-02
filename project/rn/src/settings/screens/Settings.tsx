import React from 'react';
import { Pressable, ScrollView, Switch, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSettings } from '../hooks/useSettings';
import { useStyles } from '../../common/design/useStyles';
import { settingsStyles } from './Settings.styles';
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
        <View style={styles.row}>
          <View style={styles.rowText}>
            <Text style={styles.rowTitle}>{SettingsMessages.DRAW_ALERT}</Text>
            <Text style={styles.rowBody}>{SettingsMessages.DRAW_ALERT_BODY}</Text>
          </View>
          <Switch
            value={view.isAlertOn}
            onValueChange={view.onChangeAlert}
            trackColor={styles.switchTrack}
            accessibilityLabel={SettingsMessages.DRAW_ALERT}
          />
        </View>
        {view.isAlertDenied && (
          <Pressable onPress={view.onOpenDeviceSettings} style={styles.deniedRow}>
            <Text style={styles.deniedText}>{DrawAlertMessages.DENIED_GUIDE}</Text>
            <Text style={styles.chevron}>›</Text>
          </Pressable>
        )}
        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.rowTitle}>{SettingsMessages.DARK_MODE}</Text>
          <Switch
            value={view.isDarkMode}
            onValueChange={view.onChangeDarkMode}
            trackColor={styles.switchTrack}
            accessibilityLabel={SettingsMessages.DARK_MODE}
          />
        </View>
        <View style={styles.divider} />

        <View style={styles.textSizeBlock}>
          <Text style={styles.rowTitle}>{SettingsMessages.TEXT_SIZE}</Text>
          <View style={styles.segment}>
            {view.textSizeOptions.map((option) => (
              <Pressable
                key={option.size}
                onPress={option.onSelect}
                accessibilityRole="button"
                aria-selected={option.isSelected}
                style={styles.segmentItem(option.isSelected)}
              >
                <Text style={styles.segmentLabel(option.isSelected)}>{option.label}</Text>
              </Pressable>
            ))}
          </View>
        </View>
        <View style={styles.divider} />

        <Pressable onPress={view.onOpenLicenses} accessibilityRole="button" style={styles.row}>
          <Text style={styles.rowTitle}>{SettingsMessages.LICENSES}</Text>
          <Text style={styles.chevron}>›</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
