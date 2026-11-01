import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { ManualEntryMessages } from '../enums/messages';
import { gameTabsStyles } from './GameTabs.styles';
import type { GameTabsView } from '../hooks/useManualGames';

export function GameTabs({
  tabs, canAddGame, canDeleteGame, onAddGame, onDeleteGame,
}: GameTabsView): React.ReactElement {
  const styles = useStyles(gameTabsStyles);

  return (
    <View style={styles.tabRow}>
      {tabs.map((tab) => (
        <Pressable accessibilityRole="button" accessibilityState={{ selected: tab.isActive }} aria-selected={tab.isActive} key={tab.label} onPress={tab.onSelect} style={({ pressed }) => [styles.tab(tab.isActive), pressed && styles.pressed]}>
          <AppText style={styles.tabLabel(tab.isActive)}>{tab.label}</AppText>
        </Pressable>
      ))}
      {canAddGame && (
        <Pressable accessibilityRole="button" accessibilityLabel={ManualEntryMessages.ADD_GAME} onPress={onAddGame} style={({ pressed }) => [styles.addTab, pressed && styles.pressed]}>
          <AppText style={styles.addTabLabel}>+</AppText>
        </Pressable>
      )}
      {canDeleteGame && (
        <Pressable accessibilityRole="button" onPress={onDeleteGame} style={({ pressed }) => [styles.deleteGame, pressed && styles.pressed]}>
          <AppText style={styles.deleteGameLabel}>{ManualEntryMessages.DELETE_GAME}</AppText>
        </Pressable>
      )}
    </View>
  );
}
