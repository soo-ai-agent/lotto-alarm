import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Icon } from '../../common/components/Icon';
import { useStyles } from '../../common/design/useStyles';
import { IconName } from '../../common/enums/icon';
import { roundRowStyles } from './RoundRow.styles';
import type { RoundRowView } from '../lib/roundRows';

export function RoundRow({ row }: { row: RoundRowView }): React.ReactElement {
  const styles = useStyles(roundRowStyles);

  return (
    <Pressable
      onPress={row.onSelect}
      accessibilityRole="button"
      aria-selected={row.isSelected}
      style={styles.row}
    >
      <View style={styles.texts}>
        <AppText style={styles.round(row.isSelected)}>
          {row.roundLabel} <AppText style={styles.date}>{row.dateLabel}</AppText>
        </AppText>
        {row.summary !== '' && <AppText style={styles.summary}>{row.summary}</AppText>}
      </View>
      {row.isSelected && <Icon name={IconName.CHECK} size={styles.checkIconSize} color={styles.checkIconColor} />}
    </Pressable>
  );
}
