import React from 'react';
import { Text, View } from 'react-native';
import { ballColor } from '../design/tokens';
import { useTheme } from '../design/useTheme';
import { ballStyles } from './Ball.styles';

interface BallProps {
  value: number;
  size?: number;
  /** 결과가 확정된 화면에서 틀린 번호는 색을 뺀다 */
  isMuted?: boolean;
}

export function Ball({ value, size, isMuted = false }: BallProps): React.ReactElement {
  const styles = ballStyles(useTheme());
  const diameter = size ?? styles.defaultSize;
  return (
    <View style={[styles.base(diameter, isMuted), isMuted ? null : { backgroundColor: ballColor(value) }]}>
      <Text style={styles.label(diameter, isMuted)}>{value}</Text>
    </View>
  );
}

interface BallRowProps {
  numbers: number[];
  /** 결과 확정 화면에서만 넘긴다 */
  matched?: number[];
  size?: number;
  /** 볼이 큰 화면에서 줄이 넘치지 않게 좁힌다 */
  gap?: number;
}

export function BallRow({ numbers, matched, size, gap }: BallRowProps): React.ReactElement {
  const styles = ballStyles(useTheme());
  return (
    <View style={[styles.row, gap === undefined ? null : { gap }]}>
      {numbers.map((number) => (
        <Ball key={number} value={number} size={size} isMuted={matched ? !matched.includes(number) : false} />
      ))}
    </View>
  );
}
