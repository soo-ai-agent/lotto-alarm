import { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';

/** 한쪽으로 기우는 각도 — 종이 울리는 만큼만, 넘어지지 않게 */
const SWING_DEGREES = 9;
const SWING_MS = 260;

export function useRingingSwing(): Animated.AnimatedInterpolation<string> {
  const swing = useMemo(() => new Animated.Value(0), []);

  useEffect(() => {
    const toEdge = (toValue: number) =>
      Animated.timing(swing, { toValue, duration: SWING_MS, easing: Easing.inOut(Easing.quad), useNativeDriver: true });
    const ringing = Animated.loop(Animated.sequence([toEdge(1), toEdge(-1), toEdge(0), Animated.delay(SWING_MS * 2)]));
    ringing.start();
    return () => ringing.stop();
  }, [swing]);

  return swing.interpolate({
    inputRange: [-1, 1],
    outputRange: [`-${SWING_DEGREES}deg`, `${SWING_DEGREES}deg`],
  });
}
