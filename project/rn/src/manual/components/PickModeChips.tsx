import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { pickModeChipsStyles } from './PickModeChips.styles';
import type { PickModeChip } from '../hooks/useManualGames';

export function PickModeChips({ chips }: { chips: PickModeChip[] }): React.ReactElement {
  const styles = useStyles(pickModeChipsStyles);

  return (
    <View style={styles.modeRow}>
      {chips.map((chip) => (
        <Pressable key={chip.mode} onPress={chip.onSelect} style={styles.modeChip(chip.isActive)}>
          <AppText style={styles.modeLabel(chip.isActive)}>{chip.mode}</AppText>
        </Pressable>
      ))}
    </View>
  );
}
