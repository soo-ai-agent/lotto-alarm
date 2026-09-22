import React, { useEffect, useRef } from 'react';
import { Animated, Easing } from 'react-native';
import { scanStyles, SCAN_LINE_TRAVEL } from '../screens/Scan.styles';
import { useTheme } from '../../common/design/useTheme';

const SWEEP_MS = 1300;

/** 조준 영역을 훑는 선. 디자인에 있는 유일한 스캔 화면 애니메이션이다 */
export function ScanLine(): React.ReactElement {
  const styles = scanStyles(useTheme());
  const progress = useRef(new Animated.Value(0)).current;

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
