import { Animated, Dimensions, StyleSheet } from 'react-native';
import { celebration, palette } from '../../common/design/tokens';

const BALL_COLORS: string[] = Object.values(palette.ball);
const SCREEN_HEIGHT: number = Dimensions.get('window').height;
const CONFETTI_START_Y: number = -60;
const CONFETTI_SPIN_DEGREES: string = '320deg';
const CONFETTI_LEFT_STEP: number = 4.3;
const CONFETTI_LEFT_SPAN: number = 92;
const RING_SIZE: number = 180;
const FLOATING_BALL_SIZE: number = 14;
const FLOAT_RISE: number = 190;
export const GLOW_SIZES: number[] = Array.from({ length: 11 }, (_, index) => 360 - index * 30);

function toConfettiSize(index: number): number {
  if (index % 3 === 0) {
    return 14;
  }
  if (index % 3 === 1) {
    return 10;
  }
  return 8;
}

function toBallColor(index: number): string {
  return BALL_COLORS[index % BALL_COLORS.length];
}

export const effectStyles = {
  ringColors: celebration.ringColors,
  layer: StyleSheet.absoluteFill,
  centerLayer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  confettiPiece: (index: number, value: Animated.Value) => {
    const size: number = toConfettiSize(index);
    const left: number = Math.round((4 + ((index * CONFETTI_LEFT_STEP) % CONFETTI_LEFT_SPAN)) * 10) / 10;
    return {
      position: 'absolute' as const,
      top: 0,
      left: `${left}%` as const,
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: toBallColor(index),
      opacity: value.interpolate({ inputRange: [0, 0.12, 1], outputRange: [0, 1, 1] }),
      transform: [
        { translateY: value.interpolate({ inputRange: [0, 1], outputRange: [CONFETTI_START_Y, SCREEN_HEIGHT + 60] }) },
        { rotate: value.interpolate({ inputRange: [0, 1], outputRange: ['0deg', CONFETTI_SPIN_DEGREES] }) },
      ],
    };
  },
  ring: (color: string, value: Animated.Value) => ({
    position: 'absolute' as const,
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 2,
    borderColor: color,
    opacity: value.interpolate({ inputRange: [0, 1], outputRange: [0.55, 0] }),
    transform: [{ scale: value.interpolate({ inputRange: [0, 1], outputRange: [0.4, 2.4] }) }],
  }),
  floatingBall: (index: number, value: Animated.Value) => ({
    position: 'absolute' as const,
    bottom: 180,
    left: `${18 + index * 12}%` as const,
    width: FLOATING_BALL_SIZE,
    height: FLOATING_BALL_SIZE,
    borderRadius: FLOATING_BALL_SIZE / 2,
    backgroundColor: toBallColor(index),
    opacity: value.interpolate({ inputRange: [0, 0.2, 1], outputRange: [0, 1, 0] }),
    transform: [{ translateY: value.interpolate({ inputRange: [0, 1], outputRange: [0, -FLOAT_RISE] }) }],
  }),
  glowCircle: (size: number, color: string) => ({
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: color,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  }),
  glowLayer: (value: Animated.Value) => ({
    ...StyleSheet.absoluteFill,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    opacity: value.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.45, 1, 0.45] }),
  }),
};
