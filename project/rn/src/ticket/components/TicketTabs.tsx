import React from 'react';
import { Pressable, ScrollView } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { ticketTabsStyles } from './TicketTabs.styles';
import type { TicketTabsView } from '../hooks/useTicketTabs';

/** 용지를 폴더 탭처럼 고른다 — 고른 탭과 그 아래 카드(isUnderTabs)가 한 장으로 이어진다. 탭이 없으면 그리지 않는다 */
export function TicketTabs({ tabs }: Pick<TicketTabsView, 'tabs'>): React.ReactElement {
  const styles = useStyles(ticketTabsStyles);

  if (tabs.length === 0) {
    return <></>;
  }
  return (
    <ScrollView
      horizontal showsHorizontalScrollIndicator={false} style={styles.bar} contentContainerStyle={styles.barContent}
    >
      {tabs.map((tab) => (
        <Pressable
          key={tab.id} onPress={tab.onSelect} style={styles.tab(tab.isSelected)} aria-selected={tab.isSelected}
        >
          <AppText style={styles.label(tab.isSelected)}>{tab.label}</AppText>
        </Pressable>
      ))}
    </ScrollView>
  );
}
