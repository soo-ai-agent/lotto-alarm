import React from 'react';
import { Pressable, View } from 'react-native';
import { Ball } from '../../common/components/Ball';
import { useStyles } from '../../common/design/useStyles';
import { useTextScale } from '../../common/design/useTextScale';
import { BallLook, BallSize } from '../../common/enums/lotto';
import { numberSlotsStyles } from './NumberSlots.styles';
import type { NumberSlotsView } from '../hooks/useManualGames';

/** 고른 번호 여섯 자리 — 고른 번호는 오름차순 색 공, 빈 자리는 점선 원. 공을 누르면 그 번호가 빠진다 */
export function NumberSlots({ pickedNumbers, emptyPositions }: NumberSlotsView): React.ReactElement {
  const styles = useStyles(numberSlotsStyles);
  const scale: number = useTextScale();

  const slots: React.ReactElement[] = [];
  for (const picked of pickedNumbers) {
    slots.push(
      <Pressable key={picked.value} onPress={picked.onRemove} accessibilityRole="button">
        <Ball value={picked.value} size={BallSize.DRAW} look={BallLook.FILLED} />
      </Pressable>,
    );
  }
  for (const position of emptyPositions) {
    slots.push(<View key={`empty-${position}`} style={styles.emptySlot(scale)} />);
  }

  return <View style={styles.well}>{slots}</View>;
}
