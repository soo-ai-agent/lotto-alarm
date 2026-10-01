import { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';
import { SCAN_LINE_TRAVEL } from '../components/ScanLine.styles';

const SWEEP_MS = 1300;

/** 스캔 선이 프레임 위아래를 오가는 값 */
export function useScanLineSweep(): Animated.AnimatedInterpolation<number> {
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

  return progress.interpolate({ inputRange: [0, 1], outputRange: [0, SCAN_LINE_TRAVEL] });
}
