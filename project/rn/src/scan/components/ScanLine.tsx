import React from 'react';
import { Animated } from 'react-native';
import { scanLineStyles } from './ScanLine.styles';
import { useScanLineSweep } from '../hooks/useScanLineSweep';
import { useStyles } from '../../common/design/useStyles';

export function ScanLine(): React.ReactElement {
  const styles = useStyles(scanLineStyles);
  const progress: Animated.Value = useScanLineSweep();

  return <Animated.View style={styles.line(progress)} />;
}
