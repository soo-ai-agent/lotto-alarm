import { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';

const SWING_DEGREES: number = 9;
const SWING_MS: number = 260;

export interface RingingSwing {
  rotate: Animated.AnimatedInterpolation<string>;
  ring: () => void;
}

export function useRingingSwing(isLooping: boolean): RingingSwing {
  const swing: Animated.Value = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    const ringing: Animated.CompositeAnimation = Animated.loop(
      Animated.sequence([swingOnce(swing), Animated.delay(SWING_MS * 2)]),
    );
    if (isLooping) {
      ringing.start();
    }
    return () => ringing.stop();
  }, [isLooping, swing]);

  return {
    rotate: swing.interpolate({
      inputRange: [-1, 1],
      outputRange: [`-${SWING_DEGREES}deg`, `${SWING_DEGREES}deg`],
    }),
    ring: () => swingOnce(swing).start(),
  };
}

function swingOnce(swing: Animated.Value): Animated.CompositeAnimation {
  function toEdge(toValue: number): Animated.CompositeAnimation {
    return Animated.timing(swing, {
      toValue, duration: SWING_MS, easing: Easing.inOut(Easing.quad), useNativeDriver: true,
    });
  }
  return Animated.sequence([toEdge(1), toEdge(-1), toEdge(0)]);
}
