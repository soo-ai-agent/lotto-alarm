import React from 'react';
import { Pressable } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { UnderlineTabs } from '../../common/components/UnderlineTabs';
import { useStyles } from '../../common/design/useStyles';
import { ManualEntryMessages } from '../enums/messages';
import { gameTabsStyles } from './GameTabs.styles';
import type { GameTabsView } from '../hooks/useManualGames';

/** 게임 탭 — 마지막 탭 뒤의 '게임 추가' 로 한 용지에 5게임까지 늘린다 */
export function GameTabs({ tabs, canAddGame, onAddGame }: GameTabsView): React.ReactElement {
  const styles = useStyles(gameTabsStyles);

  return (
    <UnderlineTabs tabs={tabs} accessibilityLabel={ManualEntryMessages.GAME_TABS_LABEL}>
      {canAddGame && (
        <Pressable onPress={onAddGame} accessibilityRole="button" style={styles.addButton}>
          <AppText style={styles.addLabel}>{ManualEntryMessages.ADD_GAME}</AppText>
        </Pressable>
      )}
    </UnderlineTabs>
  );
}
