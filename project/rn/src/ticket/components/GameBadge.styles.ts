import { palette, radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';
import { GameBadgeKind } from '../enums/ticketCard';

interface BadgeColors {
  background: string;
  ink: string;
}

export const gameBadgeStyles = (theme: Theme) => {
  // 낙첨은 회색으로 담담하게 — 경고색을 쓰지 않는다. 강조색은 1·2등에만
  const colors: Record<GameBadgeKind, BadgeColors> = {
    [GameBadgeKind.WAITING]: { background: 'transparent', ink: theme.sub },
    [GameBadgeKind.CHECKING]: { background: 'transparent', ink: theme.sub },
    [GameBadgeKind.NO_MATCH]: { background: theme.band, ink: theme.sub },
    [GameBadgeKind.PRIZE]: { background: palette.brand, ink: palette.onBrand },
    [GameBadgeKind.TOP_PRIZE]: { background: palette.highlight, ink: palette.onBrand },
  };
  return {
    badge: (kind: GameBadgeKind) => ({
      paddingHorizontal: space.sm + 2,
      paddingVertical: space.xs,
      borderRadius: radius.pill,
      backgroundColor: colors[kind].background,
    }),
    text: (kind: GameBadgeKind) => ({
      ...fontSizeWithLineHeight(fontStep.sm), fontWeight: '700' as const, color: colors[kind].ink
    }),
  };
};
