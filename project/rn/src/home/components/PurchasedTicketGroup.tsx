import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { BallRow } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { GameBadge } from '../../ticket/components/GameBadge';
import { purchasedTicketGroupStyles } from './PurchasedTicketGroup.styles';
import type { HomeTicketGroup } from '../lib/homeTickets';

interface PurchasedTicketGroupProps {
  group: HomeTicketGroup;
  onOpen: () => void;
}

export function PurchasedTicketGroup({ group, onOpen }: PurchasedTicketGroupProps): React.ReactElement {
  const styles = useStyles(purchasedTicketGroupStyles);

  const rows: React.ReactElement[] = [];
  for (const row of group.rows) {
    rows.push(
      <View key={row.label} style={styles.row}>
        <View style={styles.label}>
          <AppText style={styles.gameLabel}>{row.label}</AppText>
          <AppText style={styles.gameMode}>{row.mode}</AppText>
        </View>
        <BallRow numbers={row.numbers} mutedNumbers={row.mutedNumbers} size={styles.ballSize} gap={styles.ballGap} />
        {row.badge.text !== '' && <View style={styles.badge}><GameBadge {...row.badge} /></View>}
      </View>,
    );
  }

  return (
    <Pressable onPress={onOpen} style={styles.group}>
      {group.title !== '' && <AppText style={styles.title}>{group.title}</AppText>}
      {rows}
    </Pressable>
  );
}
