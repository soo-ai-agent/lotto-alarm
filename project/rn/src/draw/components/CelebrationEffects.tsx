import React from 'react';
import { Animated, Dimensions, View } from 'react-native';
import { celebration, palette } from '../../common/design/tokens';
import { useLoopedValues } from '../hooks/useLoopedValues';
import { effectStyles, GLOW_SIZES } from './Celebration.styles';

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

export function ConfettiRain({ count }: { count: number }): React.ReactElement {
  const pieces = useLoopedValues(
    count,
    (index) => 2200 + (index % 5) * 350,
    (index) => (index % 7) * 180,
    'confetti',
  );

  const falling: React.ReactElement[] = [];
  for (const [index, { id, value }] of pieces.entries()) {
    falling.push(
      <Animated.View
        key={id}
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
      />,
    );
  }

  return (
    <View pointerEvents="none" style={effectStyles.layer}>
      {falling}
    </View>
  );
}

export function ExpandingRings(): React.ReactElement {
  const rings = useLoopedValues(
    celebration.ringColors.length,
    () => RING_DURATION_MS,
    (index) => index * RING_DELAY_MS,
    'ring',
  );

  const spreading: React.ReactElement[] = [];
  for (const [index, { value }] of rings.entries()) {
    const color = celebration.ringColors[index];
    spreading.push(
      <Animated.View
        key={color}
        style={[
          effectStyles.ring(color),
          {
            opacity: value.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0] }),
            transform: [{ scale: value.interpolate({ inputRange: [0, 1], outputRange: [0.4, 2.4] }) }],
          },
        ]}
      />,
    );
  }

  return (
    <View pointerEvents="none" style={effectStyles.centerLayer}>
      {spreading}
    </View>
  );
}

export function FloatingBalls({ count }: { count: number }): React.ReactElement {
  const balls = useLoopedValues(count, () => FLOAT_DURATION_MS, (index) => index * 320, 'ball');

  const rising: React.ReactElement[] = [];
  for (const [index, { id, value }] of balls.entries()) {
    rising.push(
      <Animated.View
        key={id}
        style={[
          effectStyles.floatingBall(index, BALL_COLORS[index % BALL_COLORS.length]),
          {
            opacity: value.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 0] }),
            transform: [
              { translateY: value.interpolate({ inputRange: [0, 1], outputRange: [0, -FLOAT_RISE] }) },
            ],
          },
        ]}
      />,
    );
  }

  return (
    <View pointerEvents="none" style={effectStyles.layer}>
      {rising}
    </View>
  );
}

export function GlowPulse({ color }: { color: string }): React.ReactElement {
  const [{ value }] = useLoopedValues(1, () => 2600, () => 0, 'glow');

  // 바깥 원이 안쪽 원을 품도록 작은 것부터 거꾸로 감싼다
  let stack: React.ReactNode = null;
  for (let index = GLOW_SIZES.length - 1; index >= 0; index -= 1) {
    const size = GLOW_SIZES[index];
    stack = (
      <View key={size} style={effectStyles.glowCircle(size, color)}>
        {stack}
      </View>
    );
  }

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
