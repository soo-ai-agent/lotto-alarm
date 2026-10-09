import { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';

const SPIN_MS: number = 900;

export function useSpin(): Animated.AnimatedInterpolation<string> {
  const spin = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    const animation: Animated.CompositeAnimation = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: SPIN_MS,
        easing: Easing.linear,
        useNativeDriver: true,
      }),
    );
    animation.start();
    return () => animation.stop();
  }, [spin]);

  return spin.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
}
