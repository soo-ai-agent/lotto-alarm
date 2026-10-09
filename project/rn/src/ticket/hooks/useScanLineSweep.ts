import { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';

const SWEEP_MS: number = 1300;

export function useScanLineSweep(): Animated.Value {
  const progress = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    function sweep(toValue: number): Animated.CompositeAnimation {
      return Animated.timing(progress, {
        toValue,
        duration: SWEEP_MS,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      });
    }
    const animation: Animated.CompositeAnimation = Animated.loop(Animated.sequence([sweep(1), sweep(0)]));
    animation.start();
    return () => animation.stop();
  }, [progress]);

  return progress;
}
