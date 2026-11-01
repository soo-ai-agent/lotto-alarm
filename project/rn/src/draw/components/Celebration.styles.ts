import { Animated, StyleSheet } from 'react-native';
import { celebration, palette, space, fontStep, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';
import { CelebrationLevel } from '../../common/enums/lotto';

const AMOUNT_SIZE: Record<CelebrationLevel, number> = {
  [CelebrationLevel.GRAND]: fontStep.xxl,
  [CelebrationLevel.BIG]: fontStep.xxl,
  [CelebrationLevel.QUIET]: fontStep.xl,
  [CelebrationLevel.PLAIN]: fontStep.xl,
};

// 3등은 5등과 구분되도록 적게라도 내린다
const CONFETTI_COUNT: Record<CelebrationLevel, number> = {
  [CelebrationLevel.GRAND]: 22,
  [CelebrationLevel.BIG]: 12,
  [CelebrationLevel.QUIET]: 8,
  [CelebrationLevel.PLAIN]: 0,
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
  if (level === CelebrationLevel.GRAND) {
    glowColor = celebration.grandGlow;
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
      alignItems: 'center' as const,
      gap: 10,
      paddingHorizontal: space.xl,
      opacity: fade,
      transform: [{ scale: pop }],
    }),
    rankLabel: {
      ...fontSizeWithLineHeight(fontStep.sm),
      fontWeight: '700' as const,
      color: toRankColor(theme, level),
    },
    amount: {
      ...fontSizeWithLineHeight(AMOUNT_SIZE[level]),
      fontWeight: '700' as const,
      letterSpacing: -0.5,
      color: amountColor,
    },
    // 1등 금액이 '크게' 배율에서 화면 폭을 넘으면 줄을 바꾸지 않고 글자를 줄인다
    amountMinimumFontScale: 0.7,
    sub: { ...fontSizeWithLineHeight(fontStep.sm), color: subColor, marginTop: 2 },
    dismiss: { position: 'absolute' as const, bottom: 64, ...fontSizeWithLineHeight(fontStep.sm), color: subColor },
    glowColor,
    confettiCount: CONFETTI_COUNT[level],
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
