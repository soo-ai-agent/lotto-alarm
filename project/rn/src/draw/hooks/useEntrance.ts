import { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';

const FADE_IN_MS: number = 250;
const POP_IN_MS: number = 500;

export function useEntrance(): { fade: Animated.Value; pop: Animated.Value } {
  const fade = useMemo(() => new Animated.Value(0), []);
  const pop = useMemo(() => new Animated.Value(0.72), []);

  useEffect(() => {
    const entrance: Animated.CompositeAnimation = Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: FADE_IN_MS, useNativeDriver: true }),
      Animated.sequence([
        Animated.timing(pop, {
          toValue: 1.06,
          duration: POP_IN_MS * 0.55,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(pop, {
          toValue: 1,
          duration: POP_IN_MS * 0.45,
          easing: Easing.out(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    ]);
    entrance.start();
    return () => entrance.stop();
  }, [fade, pop]);

  return { fade, pop };
}
