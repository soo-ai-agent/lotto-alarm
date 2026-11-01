import React from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { Ball } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { numberPadStyles } from './NumberPad.styles';
import type { NumberPadView } from '../hooks/useManualGames';

export function NumberPad({ keys, onToggleNumber }: NumberPadView): React.ReactElement {
  const styles = useStyles(numberPadStyles);
  const { width: windowWidth } = useWindowDimensions();

  return (
    <View style={styles.keyGrid}>
      {keys.map((key) => (
        <Pressable key={key.value} onPress={() => onToggleNumber(key.value)} accessibilityRole="button" accessibilityLabel={String(key.value)} aria-selected={key.isSelected}
          accessibilityState={{ selected: key.isSelected, disabled: key.isDimmed }} disabled={key.isDimmed}
          style={({ pressed }) => styles.key(key.isDimmed, pressed)}>
          <Ball value={key.value} size={styles.keySize(windowWidth)} isMuted={!key.isSelected} />
        </Pressable>
      ))}
    </View>
  );
}
