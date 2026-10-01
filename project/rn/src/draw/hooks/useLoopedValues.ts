import { useEffect, useMemo } from 'react';
import { Animated, Easing } from 'react-native';

/** 되풀이하는 값 하나. id 는 묶음이 만들어질 때 정해져 다시 그려도 바뀌지 않는다 */
export interface LoopedValue {
  id: string;
  value: Animated.Value;
}

function loopAfterDelay(value: Animated.Value, duration: number, delay: number) {
  return Animated.sequence([
    Animated.delay(delay),
    Animated.loop(
      Animated.timing(value, { toValue: 1, duration, easing: Easing.linear, useNativeDriver: true }),
    ),
  ]);
}

/** 각자 다른 주기·시작 시점으로 0→1 을 되풀이하는 값 묶음 */
export function useLoopedValues(
  count: number,
  toDuration: (index: number) => number,
  toDelay: (index: number) => number,
  idPrefix: string,
): LoopedValue[] {
  const looped = useMemo(() => {
    const created: LoopedValue[] = [];
    for (let index = 0; index < count; index += 1) {
      created.push({ id: `${idPrefix}-${index}`, value: new Animated.Value(0) });
    }
    return created;
  }, [count, idPrefix]);

  useEffect(() => {
    const animations: Animated.CompositeAnimation[] = [];
    for (const [index, { value }] of looped.entries()) {
      animations.push(loopAfterDelay(value, toDuration(index), toDelay(index)));
    }
    for (const animation of animations) {
      animation.start();
    }
    return () => {
      for (const animation of animations) {
        animation.stop();
      }
    };
    // 개수·주기가 고정이라 최초 1회만 구동한다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [looped]);

  return looped;
}
