import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { roundRowStyles } from './RoundRow.styles';
import type { RoundRowView } from '../lib/roundSections';

export function RoundRow({ row }: { row: RoundRowView }): React.ReactElement {
  const styles = useStyles(roundRowStyles);

  return (
    <Pressable onPress={row.onSelect} aria-selected={row.isSelected} style={styles.row(row.hasTicket, row.isSelected)}>
      <View style={styles.rowMain}>
        <AppText style={styles.round(row.isSelected)}>{row.roundLabel}</AppText>
        <AppText style={styles.meta}>{row.meta}</AppText>
      </View>
      {row.summary !== '' && (
        <AppText style={styles.summary(row.isHighlighted, row.hasPrize)}>{row.summary}</AppText>
      )}
    </Pressable>
  );
}
