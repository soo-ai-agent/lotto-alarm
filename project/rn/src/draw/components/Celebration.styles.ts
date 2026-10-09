import { Animated, StyleSheet } from 'react-native';
import { celebration, palette, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';
import { CelebrationLevel } from '../../common/enums/lotto';

const AMOUNT_SIZE: Record<CelebrationLevel, number> = {
  [CelebrationLevel.GRAND]: 34,
  [CelebrationLevel.BIG]: 30,
  [CelebrationLevel.QUIET]: 26,
  [CelebrationLevel.PLAIN]: 24,
};

const DARK_LEVELS: readonly CelebrationLevel[] = [CelebrationLevel.GRAND, CelebrationLevel.BIG];

export const celebrationStyles = (theme: Theme, level: CelebrationLevel) => {
  let subColor: string = theme.sub;
  let amountColor: string = theme.ink;
  if (DARK_LEVELS.includes(level)) {
    subColor = celebration.onScrimSub;
    amountColor = celebration.onScrim;
  }
  let glowColor: string = celebration.bigGlow;
  let confettiCount: number = 12;
  if (level === CelebrationLevel.GRAND) {
    glowColor = celebration.grandGlow;
    confettiCount = 22;
  }

  const overlay = {
    ...StyleSheet.absoluteFill,
    backgroundColor: toScrim(theme, level),
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    overflow: 'hidden' as const,
  };

  return {
    overlay,
    fadingOverlay: (fade: Animated.Value) => ({ ...overlay, opacity: fade }),
    poppingContent: (fade: Animated.Value, pop: Animated.Value) => ({
      alignItems: 'center' as const, gap: 10, opacity: fade, transform: [{ scale: pop }]
    }),
    rankLabel: {
      ...fontSizeWithLineHeight(15.5),
      fontWeight: '700' as const,
      letterSpacing: 1,
      color: toRankColor(theme, level),
    },
    amount: {
      ...fontSizeWithLineHeight(AMOUNT_SIZE[level]),
      fontWeight: '700' as const,
      letterSpacing: -0.5,
      color: amountColor,
    },
    sub: { ...fontSizeWithLineHeight(15.5), color: subColor, marginTop: 2 },
    dismiss: { position: 'absolute' as const, bottom: 64, ...fontSizeWithLineHeight(14.5), color: subColor },
    glowColor,
    confettiCount,
    floatingBallCount: 6,
  };
};

function toScrim(theme: Theme, level: CelebrationLevel): string {
  if (level === CelebrationLevel.GRAND) {
    return celebration.grandScrim;
  }
  if (level === CelebrationLevel.BIG) {
    return celebration.bigScrim;
  }
  if (level === CelebrationLevel.QUIET) {
    return theme.quietScrim;
  }
  return theme.plainScrim;
}

function toRankColor(theme: Theme, level: CelebrationLevel): string {
  if (level === CelebrationLevel.GRAND) {
    return celebration.gold;
  }
  if (level === CelebrationLevel.BIG) {
    return palette.highlight;
  }
  return theme.sub;
}
