import { Animated, StyleSheet } from 'react-native';
import { palette, radius, space, tabularNumbers, typeScale } from '../../common/design/tokens';
import type { DimensionValue } from 'react-native';
import type { Theme } from '../../common/design/tokens';

const CARD_WIDTH: number = 280;
/** 1·2등 금액만 글자 역할(32)보다 크게 쓴다 — 화면 전체를 쓰는 유일한 자리다 */
const TOP_AMOUNT = { fontSize: 40, lineHeight: 48, fontWeight: '800' as const };
const TOP_DISMISS_BOTTOM: number = 48;

interface ScatteredBall {
  value: number;
  left: DimensionValue;
  top: DimensionValue;
}

/** 1·2등 화면 가장자리에 흩어 둔 장식 공 — 번호에 뜻은 없고 구간 색이 고르게 섞이도록 골랐다 */
export const SCATTERED_BALLS: readonly ScatteredBall[] = [
  { value: 6, left: '11%', top: '15%' },
  { value: 12, left: '80%', top: '11%' },
  { value: 32, left: '48%', top: '18%' },
  { value: 20, left: '19%', top: '76%' },
  { value: 41, left: '77%', top: '81%' },
];

export const celebrationStyles = (theme: Theme) => ({
  fading: (fade: Animated.Value) => ({ ...StyleSheet.absoluteFill, opacity: fade }),
  scrim: {
    flex: 1,
    backgroundColor: palette.scrim,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  card: (pop: Animated.Value) => ({
    width: CARD_WIDTH,
    paddingVertical: space.xl + space.xs,
    paddingHorizontal: space.screen,
    borderRadius: radius.sheet,
    backgroundColor: theme.surface,
    alignItems: 'center' as const,
    gap: space.sm,
    shadowColor: palette.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
    transform: [{ scale: pop }],
  }),
  cardRound: { ...typeScale.body, color: theme.muted, textAlign: 'center' as const },
  cardTitle: { ...typeScale.title, color: theme.strong, textAlign: 'center' as const },
  cardAmount: {
    ...typeScale.amount, ...tabularNumbers, fontWeight: '800' as const, color: theme.strong,
    textAlign: 'center' as const,
  },
  cardDismiss: { ...typeScale.caption, marginTop: space.sm, color: theme.muted, textAlign: 'center' as const },
  topScreen: {
    flex: 1,
    backgroundColor: theme.primary,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingHorizontal: space.screen,
  },
  scattered: StyleSheet.absoluteFill,
  scatteredBall: (left: DimensionValue, top: DimensionValue) => ({
    position: 'absolute' as const, left, top, opacity: 0.9,
  }),
  topContent: (pop: Animated.Value) => ({
    alignItems: 'center' as const, gap: space.md, transform: [{ scale: pop }],
  }),
  topTitle: { ...typeScale.headline, fontWeight: '600' as const, color: theme.onPrimary, textAlign: 'center' as const },
  topAmount: { ...TOP_AMOUNT, ...tabularNumbers, color: theme.onPrimary, textAlign: 'center' as const },
  topDismiss: {
    ...typeScale.caption, position: 'absolute' as const, bottom: TOP_DISMISS_BOTTOM, color: theme.onPrimary,
    opacity: 0.85,
  },
});
