import { palette, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const EMPTY_ART_BALL_SIZE: number = 26;

export const emptyTicketArtStyles = (theme: Theme) => ({
  emptyArt: {
    width: 220,
    height: 128,
    borderWidth: 2,
    borderStyle: 'dashed' as const,
    borderColor: theme.chevron,
    borderRadius: 16,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: space.md,
    marginBottom: space.xl - 4,
  },
  emptyArtBall: (color: string) => ({
    width: EMPTY_ART_BALL_SIZE,
    height: EMPTY_ART_BALL_SIZE,
    borderRadius: EMPTY_ART_BALL_SIZE / 2,
    backgroundColor: color,
  }),
  artBallColors: Object.values(palette.ball),
  emptyArtBallRow: { flexDirection: 'row' as const, gap: 7 },
  emptyArtBar: { width: 96, height: 7, borderRadius: 4, backgroundColor: theme.band },
  emptyBody: {
    flex: 1,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingHorizontal: 40,
    /** 작은 화면에서도 위 안내 문장·아래 알림 카드와 붙지 않게 */
    paddingVertical: space.xl,
  },
  localOnly: { ...typeScale.caption, color: theme.sub, textAlign: 'center' as const },
});
