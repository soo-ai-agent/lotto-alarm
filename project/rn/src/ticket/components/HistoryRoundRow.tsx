import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { historyRoundRowStyles } from './HistoryRoundRow.styles';
import type { HistoryRow } from '../lib/historySections';

export function HistoryRoundRow({ row }: { row: HistoryRow }): React.ReactElement {
  const styles = useStyles(historyRoundRowStyles);

  return (
    <Pressable onPress={row.onOpen} style={styles.row(row.hasTicket)}>
      <View style={styles.rowMain}>
        <AppText style={styles.round}>{row.roundLabel}</AppText>
        <AppText style={styles.meta}>{row.meta}</AppText>
      </View>
      {row.summary !== '' && (
        <AppText style={styles.summary(row.isHighlighted, row.hasPrize)}>{row.summary}</AppText>
      )}
      <AppText style={styles.chevron}>›</AppText>
    </Pressable>
  );
}
