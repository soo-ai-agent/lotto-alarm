import React, { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';
import { palette } from '../../common/design/tokens';

const BALL_COLORS = [
  palette.ball.first,
  palette.ball.second,
  palette.ball.third,
  palette.ball.fourth,
  palette.ball.fifth,
];
const BALL_SIZE = 26;
const GAP = 6;
const JUMP_HEIGHT = 18;
const CYCLE_MS = 1100;
const STAGGER_MS = 90;

/** 스플래시 유지 중 보여주는 번호 볼 점프. 순차 지연으로 물결처럼 튄다 */
export function JumpingBalls(): React.ReactElement {
  const progress = useRef(BALL_COLORS.map(() => new Animated.Value(0))).current;

  useEffect(() => {
    const animations = progress.map((value, index) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(index * STAGGER_MS),
          Animated.timing(value, {
            toValue: 1,
            duration: CYCLE_MS * 0.3,
            easing: Easing.out(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration: CYCLE_MS * 0.3,
            easing: Easing.in(Easing.quad),
            useNativeDriver: true,
          }),
          Animated.delay(CYCLE_MS * 0.4 - index * STAGGER_MS),
        ]),
      ),
    );
    animations.forEach((animation) => animation.start());
    return () => animations.forEach((animation) => animation.stop());
  }, [progress]);

  return (
    <View style={{ flexDirection: 'row', gap: GAP, height: BALL_SIZE + JUMP_HEIGHT, alignItems: 'flex-end' }}>
      {BALL_COLORS.map((color, index) => (
        <Animated.View
          key={color}
          style={{
            width: BALL_SIZE,
            height: BALL_SIZE,
            borderRadius: BALL_SIZE / 2,
            backgroundColor: color,
            transform: [
              {
                translateY: progress[index].interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, -JUMP_HEIGHT],
                }),
              },
            ],
          }}
        />
      ))}
    </View>
  );
}
