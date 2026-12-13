import React from 'react';
import { Pressable, View, useWindowDimensions } from 'react-native';
import { AppText } from '../../common/components/AppText';
import { useStyles } from '../../common/design/useStyles';
import { numberPadStyles } from './NumberPad.styles';
import type { NumberPadView } from '../hooks/useManualGames';

/** 번호판 1~45 — 고르면 그 번호의 공 색으로 채우고, 여섯 개를 고르면 나머지는 꺼진다 */
export function NumberPad({ keys, onToggleNumber }: NumberPadView): React.ReactElement {
  const styles = useStyles(numberPadStyles);
  const { width: windowWidth } = useWindowDimensions();

  const cells: React.ReactElement[] = [];
  for (const key of keys) {
    cells.push(
      <Pressable
        key={key.value}
        onPress={() => onToggleNumber(key.value)}
        disabled={key.isDimmed}
        accessibilityRole="button"
        aria-pressed={key.isSelected}
        style={styles.key(key.value, key.isSelected, key.isDimmed, windowWidth)}
      >
        <AppText style={styles.keyLabel(key.isSelected)}>{key.value}</AppText>
      </Pressable>,
    );
  }

  return <View style={styles.grid}>{cells}</View>;
}
