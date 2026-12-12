import React from 'react';
import { View } from 'react-native';
import { AppText } from './AppText';
import { useStyles } from '../design/useStyles';
import { useTextScale } from '../design/useTextScale';
import { BallLook, BallSize } from '../enums/lotto';
import { ballStyles } from './Ball.styles';

interface BallProps {
  value: number;
  size: BallSize;
  look: BallLook;
}

export function Ball({ value, size, look }: BallProps): React.ReactElement {
  const styles = useStyles(ballStyles);
  const scale: number = useTextScale();
  return (
    <View style={styles.ball(size, look, value, scale)}>
      <AppText style={styles.label(size, look)}>{value}</AppText>
    </View>
  );
}
