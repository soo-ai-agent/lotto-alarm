import { palette, ballSize } from '../../design/tokens';
import type { Theme } from '../../design/tokens';

export const ballStyles = (theme: Theme) => ({
  base: (size: number, isMuted: boolean) => ({
    width: size,
    height: size,
    borderRadius: size / 2,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: isMuted ? 1 : 0,
    borderColor: theme.ballMissBorder,
  }),
  label: (size: number, isMuted: boolean) => ({
    fontSize: size * 0.42,
    fontWeight: '700' as const,
    color: isMuted ? theme.ballMissInk : palette.onBrand,
  }),
  row: { flexDirection: 'row' as const, gap: 4 },
  defaultSize: ballSize.row,
});
