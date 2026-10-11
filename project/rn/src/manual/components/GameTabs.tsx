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
        <Pressable key={tab.label} onPress={tab.onSelect} style={styles.tab(tab.isActive)}>
          <AppText style={styles.tabLabel(tab.isActive)}>{tab.label}</AppText>
        </Pressable>
      ))}
      {canAddGame && (
        <Pressable onPress={onAddGame} style={styles.addTab}>
          <AppText style={styles.addTabLabel}>+</AppText>
        </Pressable>
      )}
      {canDeleteGame && (
        <Pressable onPress={onDeleteGame} style={styles.deleteGame}>
          <AppText style={styles.deleteGameLabel}>{ManualEntryMessages.DELETE_GAME}</AppText>
        </Pressable>
      )}
    </View>
  );
}
