import React, { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';
import { scanStyles, SCAN_LINE_TRAVEL } from '../screens/Scan.styles';
import { useStyles } from '../../common/design/useStyles';

const SWEEP_MS = 1300;

export function ScanLine(): React.ReactElement {
  const styles = useStyles(scanStyles);
  const progress = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    const sweep = (toValue: number) =>
      Animated.timing(progress, {
        toValue,
        duration: SWEEP_MS,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      });
    const animation = Animated.loop(Animated.sequence([sweep(1), sweep(0)]));
    animation.start();
    return () => animation.stop();
  }, [progress]);

  const translateY = progress.interpolate({ inputRange: [0, 1], outputRange: [0, SCAN_LINE_TRAVEL] });
  return <Animated.View style={[styles.scanLine, { transform: [{ translateY }] }]} />;
}
