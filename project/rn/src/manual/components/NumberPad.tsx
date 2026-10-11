import React from 'react';
import { Pressable, View } from 'react-native';
import { Ball } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { numberPadStyles } from './NumberPad.styles';
import type { NumberPadView } from '../hooks/useManualGames';

export function NumberPad({ keys, onToggleNumber }: NumberPadView): React.ReactElement {
  const styles = useStyles(numberPadStyles);

  return (
    <View style={styles.keyGrid}>
      {keys.map((key) => (
        <Pressable key={key.value} onPress={() => onToggleNumber(key.value)} style={styles.key(key.isDimmed)}>
          <Ball value={key.value} size={styles.keySize} isMuted={!key.isSelected} />
        </Pressable>
      ))}
    </View>
  );
}
