import React from 'react';
import { View } from 'react-native';
import { AppText } from './AppText';
import { useStyles } from '../design/useStyles';
import { ballStyles } from './Ball.styles';

interface BallProps {
  value: number;
  size: number;
  isMuted: boolean;
}

export function Ball({ value, size, isMuted }: BallProps): React.ReactElement {
  const styles = useStyles(ballStyles);
  return (
    <View style={styles.base(size, isMuted, value)}>
      <AppText numberOfLines={1} maxFontSizeMultiplier={1.5} style={styles.label(size, isMuted)}>{value}</AppText>
    </View>
  );
}

interface BallRowProps {
  numbers: number[];
  mutedNumbers: number[];
  size: number;
  gap: number;
}

export function BallRow({ numbers, mutedNumbers, size, gap }: BallRowProps): React.ReactElement {
  const styles = useStyles(ballStyles);
  return (
    <View style={styles.row(gap)}>
      {numbers.map((number) => (
        <Ball key={number} value={number} size={size} isMuted={mutedNumbers.includes(number)} />
      ))}
    </View>
  );
}
