import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, Easing, View } from 'react-native';
import { celebration, palette } from '../../common/design/tokens';
import { effectStyles, GLOW_SIZES } from './Celebration.styles';

/**
 * 축하 연출의 움직임만 담당한다. 값 계산은 없고 스타일은 Celebration.styles.ts 에 있다.
 * 애니메이션 구동용 ref/effect 는 JumpingBalls 와 같은 이유로 컴포넌트에 둔다.
 */

const BALL_COLORS = [
  palette.ball.first,
  palette.ball.second,
  palette.ball.third,
  palette.ball.fourth,
  palette.ball.fifth,
];
const SCREEN_HEIGHT = Dimensions.get('window').height;
const CONFETTI_START_Y = -60;
const CONFETTI_SPIN_DEGREES = '320deg';
const RING_DELAY_MS = 600;
const RING_DURATION_MS = 1800;
const FLOAT_DURATION_MS = 2400;
const FLOAT_RISE = 190;

/** 처음 한 번만 지연한 뒤 무한 반복한다 (CSS animation-delay 와 같은 동작) */
function loopAfterDelay(value: Animated.Value, duration: number, delay: number) {
  return Animated.sequence([
    Animated.delay(delay),
    Animated.loop(
      Animated.timing(value, { toValue: 1, duration, easing: Easing.linear, useNativeDriver: true }),
    ),
  ]);
}

function useLoopedValues(count: number, toDuration: (index: number) => number, toDelay: (index: number) => number) {
  const values = useRef(Array.from({ length: count }, () => new Animated.Value(0))).current;

  useEffect(() => {
    const animations = values.map((value, index) =>
      loopAfterDelay(value, toDuration(index), toDelay(index)),
    );
    animations.forEach((animation) => animation.start());
    return () => animations.forEach((animation) => animation.stop());
    // 개수·주기가 고정이라 최초 1회만 구동한다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values]);

  return values;
}

/** 1·2등: 번호 볼이 화면 위에서 쏟아진다 */
export function ConfettiRain({ count }: { count: number }): React.ReactElement {
  const values = useLoopedValues(
    count,
    (index) => 2200 + (index % 5) * 350,
    (index) => (index % 7) * 180,
  );

  return (
    <View pointerEvents="none" style={effectStyles.layer}>
      {values.map((value, index) => (
        <Animated.View
          key={index}
          style={[
            effectStyles.confettiPiece(index, BALL_COLORS[index % BALL_COLORS.length]),
            {
              opacity: value.interpolate({ inputRange: [0, 0.12, 1], outputRange: [0, 1, 1] }),
              transform: [
                {
                  translateY: value.interpolate({
                    inputRange: [0, 1],
                    outputRange: [CONFETTI_START_Y, SCREEN_HEIGHT + 60],
                  }),
                },
                {
                  rotate: value.interpolate({
                    inputRange: [0, 1],
                    outputRange: ['0deg', CONFETTI_SPIN_DEGREES],
                  }),
                },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

/** 1등: 링이 가운데에서 퍼진다 */
export function ExpandingRings(): React.ReactElement {
  const values = useLoopedValues(
    celebration.ringColors.length,
    () => RING_DURATION_MS,
    (index) => index * RING_DELAY_MS,
  );

  return (
    <View pointerEvents="none" style={effectStyles.centerLayer}>
      {values.map((value, index) => (
        <Animated.View
          key={celebration.ringColors[index]}
          style={[
            effectStyles.ring(celebration.ringColors[index]),
            {
              opacity: value.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0] }),
              transform: [{ scale: value.interpolate({ inputRange: [0, 1], outputRange: [0.4, 2.4] }) }],
            },
          ]}
        />
      ))}
    </View>
  );
}

/** 3등: 볼 몇 개가 조용히 떠오른다 */
export function FloatingBalls({ count }: { count: number }): React.ReactElement {
  const values = useLoopedValues(
    count,
    () => FLOAT_DURATION_MS,
    (index) => index * 320,
  );

  return (
    <View pointerEvents="none" style={effectStyles.layer}>
      {values.map((value, index) => (
        <Animated.View
          key={index}
          style={[
            effectStyles.floatingBall(index, BALL_COLORS[index % BALL_COLORS.length]),
            {
              opacity: value.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 0] }),
              transform: [
                { translateY: value.interpolate({ inputRange: [0, 1], outputRange: [0, -FLOAT_RISE] }) },
              ],
            },
          ]}
        />
      ))}
    </View>
  );
}

/** 1·2등 배경 글로우. blur 필터가 없어 옅은 원을 겹쳐 번짐을 흉내낸다 */
export function GlowPulse({ color }: { color: string }): React.ReactElement {
  const [value] = useLoopedValues(1, () => 2600, () => 0);
  const stack = GLOW_SIZES.reduceRight<React.ReactNode>(
    (child, size) => (
      <View key={size} style={effectStyles.glowCircle(size, color)}>
        {child}
      </View>
    ),
    null,
  );

  return (
    <Animated.View
      pointerEvents="none"
      style={[
        effectStyles.centerLayer,
        { opacity: value.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.45, 1, 0.45] }) },
      ]}
    >
      {stack}
    </Animated.View>
  );
}
