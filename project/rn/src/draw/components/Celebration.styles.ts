import { StyleSheet } from 'react-native';
import { celebration, palette, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';
import { CelebrationLevel } from '../../common/enums/lotto';

const CONFETTI_LEFT_STEP = 4.3;
const CONFETTI_LEFT_SPAN = 92;
const RING_SIZE = 180;
/** 바깥에서 안으로 겹칠수록 진해진다. 겹을 늘려 경계선이 보이지 않게 한다 */
export const GLOW_SIZES = Array.from({ length: 11 }, (_, index) => 360 - index * 30);
const FLOATING_BALL_SIZE = 14;

const AMOUNT_SIZE: Record<CelebrationLevel, number> = {
  [CelebrationLevel.GRAND]: 34,
  [CelebrationLevel.BIG]: 30,
  [CelebrationLevel.QUIET]: 26,
  [CelebrationLevel.PLAIN]: 24,
};

function toConfettiSize(index: number): number {
  if (index % 3 === 0) {
    return 14;
  }
  return index % 3 === 1 ? 10 : 8;
}

export const effectStyles = {
  layer: StyleSheet.absoluteFillObject,
  centerLayer: {
    ...StyleSheet.absoluteFillObject,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  confettiPiece: (index: number, color: string) => {
    const size = toConfettiSize(index);
    const left = Math.round((4 + ((index * CONFETTI_LEFT_STEP) % CONFETTI_LEFT_SPAN)) * 10) / 10;
    return {
      position: 'absolute' as const,
      top: 0,
      left: `${left}%` as const,
      width: size,
      height: size,
      borderRadius: size / 2,
      backgroundColor: color,
    };
  },
  ring: (color: string) => ({
    position: 'absolute' as const,
    width: RING_SIZE,
    height: RING_SIZE,
    borderRadius: RING_SIZE / 2,
    borderWidth: 2,
    borderColor: color,
  }),
  floatingBall: (index: number, color: string) => ({
    position: 'absolute' as const,
    bottom: 180,
    left: `${18 + index * 12}%` as const,
    width: FLOATING_BALL_SIZE,
    height: FLOATING_BALL_SIZE,
    borderRadius: FLOATING_BALL_SIZE / 2,
    backgroundColor: color,
  }),
  glowCircle: (size: number, color: string) => ({
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: color,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  }),
};

const DARK_LEVELS: readonly CelebrationLevel[] = [CelebrationLevel.GRAND, CelebrationLevel.BIG];

export const celebrationStyles = (theme: Theme, level: CelebrationLevel) => {
  const isOnDark = DARK_LEVELS.includes(level);
  const subColor = isOnDark
    ? celebration.onScrimSub
    : level === CelebrationLevel.PLAIN
      ? theme.faint
      : theme.sub;

  return {
    overlay: {
      ...StyleSheet.absoluteFillObject,
      backgroundColor: toScrim(theme, level),
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      overflow: 'hidden' as const,
    },
    content: { alignItems: 'center' as const, gap: 10 },
    rankLabel: {
      fontSize: 13,
      fontWeight: '700' as const,
      letterSpacing: 1,
      color: toRankColor(theme, level),
    },
    amount: {
      fontSize: AMOUNT_SIZE[level],
      fontWeight: '700' as const,
      letterSpacing: -0.5,
      color: isOnDark ? celebration.onScrim : theme.ink,
    },
    sub: { fontSize: 13, color: subColor, marginTop: 2 },
    dismiss: { position: 'absolute' as const, bottom: 64, fontSize: 12, color: subColor },
    glowColor: level === CelebrationLevel.GRAND ? celebration.grandGlow : celebration.bigGlow,
    confettiCount: level === CelebrationLevel.GRAND ? 22 : 12,
    floatingBallCount: 6,
    space,
  };
};

function toScrim(theme: Theme, level: CelebrationLevel): string {
  if (level === CelebrationLevel.GRAND) {
    return celebration.grandScrim;
  }
  if (level === CelebrationLevel.BIG) {
    return celebration.bigScrim;
  }
  return level === CelebrationLevel.QUIET ? theme.quietScrim : theme.plainScrim;
}

function toRankColor(theme: Theme, level: CelebrationLevel): string {
  if (level === CelebrationLevel.GRAND) {
    return celebration.gold;
  }
  return level === CelebrationLevel.BIG ? palette.highlight : theme.sub;
}
