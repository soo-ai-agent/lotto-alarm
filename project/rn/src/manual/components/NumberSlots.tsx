import React from 'react';
import { Pressable, View } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { Ball } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { ManualEntryMessages } from '../enums/messages';
import { numberSlotsStyles } from './NumberSlots.styles';
import type { NumberSlotsView } from '../hooks/useManualGames';

export function NumberSlots({ pickedNumbers, emptyPositions, onClear }: NumberSlotsView): React.ReactElement {
  const styles = useStyles(numberSlotsStyles);

  return (
    <View style={styles.slotRow}>
      {pickedNumbers.map((picked) => (
        <Pressable accessibilityRole="button" key={picked.value} onPress={picked.onRemove}>
          <Ball value={picked.value} size={styles.slotSize} isMuted={false} />
        </Pressable>
      ))}
      {emptyPositions.map((position) => <View key={position} style={styles.emptySlot} />)}
      <Pressable accessibilityRole="button" onPress={onClear} style={({ pressed }) => [styles.clearButton, pressed && styles.pressed]}>
        <AppText style={styles.clearLabel}>{ManualEntryMessages.CLEAR}</AppText>
      </Pressable>
    </View>
  );
}
