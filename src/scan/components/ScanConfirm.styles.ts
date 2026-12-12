import { ballSize, radius, size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const BALLS_PER_GAME: number = 6;
const GAME_LABEL_WIDTH: number = 16;

export const scanConfirmStyles = (theme: Theme) => ({
  texts: { gap: space.xs },
  title: { ...typeScale.title, color: theme.strong },
  meta: { ...typeScale.caption, color: theme.muted },
  games: {
    backgroundColor: theme.well,
    borderRadius: radius.card,
    paddingVertical: space.sm,
    paddingHorizontal: space.lg,
    gap: space.xs,
  },
  row: {
    minHeight: size.touch,
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    alignItems: 'center' as const,
    columnGap: space.sm,
    rowGap: space.xs,
  },
  label: { ...typeScale.body, fontWeight: '700' as const, width: GAME_LABEL_WIDTH, color: theme.strong },
  /** 용지 카드의 게임 줄과 같은 배치 — 공 여섯 개를 글자와 방식 사이에 고르게 펼친다 */
  balls: (scale: number) => ({
    flexGrow: 1,
    flexDirection: 'row' as const,
    justifyContent: 'space-between' as const,
    maxWidth: ballSize.row * scale * BALLS_PER_GAME + space.sm * (BALLS_PER_GAME - 1),
  }),
  mode: {
    ...typeScale.caption, marginLeft: 'auto' as const, minWidth: size.touch, textAlign: 'right' as const,
    color: theme.muted,
  },
  actions: { gap: space.sm },
});
