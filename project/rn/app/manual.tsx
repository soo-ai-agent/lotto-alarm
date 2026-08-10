import React from 'react';
import { Pressable, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useManualEntry } from '../src/hooks/useManualEntry';
import { useTheme } from '../src/design/useTheme';
import { manualStyles } from '../src/components/manual/Manual.styles';
import { Ball } from '../src/components/ball/Ball';

const SCREEN_TITLE = '번호 직접 입력';
const HEADLINE_SUFFIX = '회\n번호를 선택해 주세요';
const CLEAR_LABEL = '지우기';
const KEY_SIZE = 40;

export default function ManualEntryScreen(): React.ReactElement {
  const view = useManualEntry();
  const styles = manualStyles(useTheme());

  return (
    <SafeAreaView style={styles.screen}>
      <View style={styles.navBar}>
        <Pressable onPress={view.onBack} style={styles.backButton}>
          <Text style={styles.backLabel}>‹</Text>
        </Pressable>
        <Text style={styles.navTitle}>{SCREEN_TITLE}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.header}>
          <Text style={styles.headline}>
            {view.round}
            {HEADLINE_SUFFIX}
          </Text>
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
            <Text style={styles.clearLabel}>{CLEAR_LABEL}</Text>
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
              <Ball value={key.value} size={KEY_SIZE} isMuted={!key.isSelected} />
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
