import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { ManualEntryMessages } from '../enums/messages';
import { manualRoundHeaderStyles } from './ManualRoundHeader.styles';
import type { ManualRoundHeaderView } from '../hooks/useManualEntry';

export function ManualRoundHeader({
  roundLabel, subline, onOpenRoundPicker,
}: ManualRoundHeaderView): React.ReactElement {
  const styles = useStyles(manualRoundHeaderStyles);

  return (
    <View style={styles.header}>
      <Pressable onPress={onOpenRoundPicker} accessibilityRole="button" style={styles.roundButton}>
        <AppText style={styles.roundLabel}>{roundLabel}</AppText>
        <AppText style={styles.roundChevron}>▾</AppText>
      </Pressable>
      <AppText style={styles.headline}>{ManualEntryMessages.HEADLINE}</AppText>
      <AppText style={styles.subline}>{subline}</AppText>
    </View>
  );
}
