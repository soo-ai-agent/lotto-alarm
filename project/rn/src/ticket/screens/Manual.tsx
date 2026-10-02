import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useManualEntry } from '../hooks/useManualEntry';
import { useStyles } from '../../common/design/useStyles';
import { manualStyles } from './Manual.styles';
import { Ball } from '../../common/components/Ball';
import { ManualEntryMessages } from '../enums/messages';
import { fillMessage } from '../../common/lib/fillMessage';

export default function ManualEntryScreen(): React.ReactElement {
  const view = useManualEntry();
  const styles = useStyles(manualStyles);

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
        <Text style={styles.navTitle}>{ManualEntryMessages.TITLE}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.headline}>{fillMessage(ManualEntryMessages.HEADLINE, { round: view.round })}</Text>
          <Text style={styles.subline}>{view.subline}</Text>
        </View>

        <View style={styles.tabRow}>
          {view.tabs.map((tab) => (
            <Pressable key={tab.label} onPress={tab.onSelect} style={styles.tab(tab.isActive)}>
              <Text style={styles.tabLabel(tab.isActive)}>{tab.label}</Text>
            </Pressable>
          ))}
          {view.canAddGame && (
            <Pressable onPress={view.onAddGame} style={styles.addTab}>
              <Text style={styles.addTabLabel}>+</Text>
            </Pressable>
          )}
        </View>

        <View style={styles.slotRow}>
          {view.slots.map((slot) =>
            slot.value === null ? (
              <View key={slot.index} style={styles.emptySlot} />
            ) : (
              <Ball key={slot.index} value={slot.value} size={styles.slotSize} />
            ),
          )}
          <Pressable onPress={view.onClearGame}>
            <Text style={styles.clearLabel}>{ManualEntryMessages.CLEAR}</Text>
          </Pressable>
        </View>

        <View style={styles.modeRow}>
          {view.modes.map((mode) => (
            <Pressable key={mode.mode} onPress={mode.onSelect} style={styles.modeChip(mode.isActive)}>
              <Text style={styles.modeLabel(mode.isActive)}>{mode.mode}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.band} />

        <View style={styles.keyGrid}>
          {view.keys.map((key) => (
            <Pressable
              key={key.value}
              onPress={() => view.onToggleNumber(key.value)}
              style={{ opacity: key.isDimmed ? 0.35 : 1 }}
            >
              <Ball value={key.value} size={styles.keySize} isMuted={!key.isSelected} />
            </Pressable>
          ))}
        </View>
      </ScrollView>

      <Pressable onPress={view.onSave} style={styles.ctaWrap}>
        <View style={styles.cta(view.isSavable)}>
          <Text style={styles.ctaLabel(view.isSavable)}>{view.saveLabel}</Text>
        </View>
      </Pressable>
    </SafeAreaView>
  );
}
