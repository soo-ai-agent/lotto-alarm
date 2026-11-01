import React from 'react';
import { Animated, View, useWindowDimensions } from 'react-native';
import { useLoopedValues, type LoopedValue } from '../hooks/useLoopedValues';
import { effectStyles, GLOW_SIZES } from './CelebrationEffects.styles';

const RING_DELAY_MS: number = 600;
const RING_DURATION_MS: number = 1800;
const FLOAT_DURATION_MS: number = 2400;

export function ConfettiRain({ count }: { count: number }): React.ReactElement {
  const { height: screenHeight } = useWindowDimensions();
  const pieces: LoopedValue[] = useLoopedValues(
    count,
    (index) => 2200 + (index % 5) * 350,
    (index) => (index % 7) * 180,
    'confetti',
  );

  const falling: React.ReactElement[] = [];
  for (const [index, { id, value }] of pieces.entries()) {
    falling.push(<Animated.View key={id} style={effectStyles.confettiPiece(index, value, screenHeight)} />);
  }

  return (
    <View pointerEvents="none" style={effectStyles.layer}>
      {falling}
    </View>
  );
}

export function ExpandingRings(): React.ReactElement {
  const rings: LoopedValue[] = useLoopedValues(
    effectStyles.ringColors.length,
    () => RING_DURATION_MS,
    (index) => index * RING_DELAY_MS,
    'ring',
  );

  const spreading: React.ReactElement[] = [];
  for (const [index, { value }] of rings.entries()) {
    const color: string = effectStyles.ringColors[index];
    spreading.push(<Animated.View key={color} style={effectStyles.ring(color, value)} />);
  }

  return (
    <View pointerEvents="none" style={effectStyles.centerLayer}>
      {spreading}
    </View>
  );
}

export function FloatingBalls({ count }: { count: number }): React.ReactElement {
  const balls: LoopedValue[] = useLoopedValues(count, () => FLOAT_DURATION_MS, (index) => index * 320, 'ball');

  const rising: React.ReactElement[] = [];
  for (const [index, { id, value }] of balls.entries()) {
    rising.push(<Animated.View key={id} style={effectStyles.floatingBall(index, value)} />);
  }

  return (
    <View pointerEvents="none" style={effectStyles.layer}>
      {rising}
    </View>
  );
}

export function GlowPulse({ color }: { color: string }): React.ReactElement {
  const [{ value }] = useLoopedValues(1, () => 2600, () => 0, 'glow');

  // 바깥 원이 안쪽 원을 품도록 가장 작은 원부터 거꾸로 감싼다
  const smallest: number = GLOW_SIZES[GLOW_SIZES.length - 1];
  let stack: React.ReactElement = <View key={smallest} style={effectStyles.glowCircle(smallest, color)} />;
  for (let index = GLOW_SIZES.length - 2; index >= 0; index -= 1) {
    const size: number = GLOW_SIZES[index];
    stack = (
      <View key={size} style={effectStyles.glowCircle(size, color)}>
        {stack}
      </View>
    );
  }

  return (
    <Animated.View pointerEvents="none" style={effectStyles.glowLayer(value)}>
      {stack}
    </Animated.View>
  );
}
