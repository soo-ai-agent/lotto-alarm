import { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';

const FADE_IN_MS: number = 250;
const POP_IN_MS: number = 500;

function popIn(pop: Animated.Value): Animated.CompositeAnimation {
  return Animated.sequence([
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
  ]);
}

export function useEntrance(isReduceMotionEnabled: boolean): { fade: Animated.Value; pop: Animated.Value } {
  const fade = useMemo(() => new Animated.Value(0), []);
  const pop = useMemo(() => new Animated.Value(0.72), []);

  useEffect(() => {
    const fadeIn: Animated.CompositeAnimation = Animated.timing(fade, {
      toValue: 1,
      duration: FADE_IN_MS,
      useNativeDriver: true,
    });
    let entrance: Animated.CompositeAnimation = Animated.parallel([fadeIn, popIn(pop)]);
    if (isReduceMotionEnabled) {
      pop.setValue(1);
      entrance = fadeIn;
    }
    entrance.start();
    return () => entrance.stop();
  }, [fade, pop, isReduceMotionEnabled]);

  return { fade, pop };
}
