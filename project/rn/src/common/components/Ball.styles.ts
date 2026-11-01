import { palette, fontSizeWithLineHeight } from '../design/tokens';
import type { Theme } from '../design/tokens';

const BALL_RANGE_SIZE: number = 10;

function ballColor(value: number): string {
  const { first, second, third, fourth, fifth } = palette.ball;
  const bucket: number = Math.ceil(value / BALL_RANGE_SIZE);
  if (bucket <= 1) {
    return first;
  }
  if (bucket === 2) {
    return second;
  }
  if (bucket === 3) {
    return third;
  }
  if (bucket === 4) {
    return fourth;
  }
  return fifth;
}

export const ballStyles = (theme: Theme) => ({
  base: (size: number, isMuted: boolean, value: number) => {
    let borderWidth: number = 0;
    let backgroundColor: string = ballColor(value);
    if (isMuted) {
      borderWidth = 1;
      backgroundColor = 'transparent';
    }
    return {
      width: size,
      height: size,
      borderRadius: size / 2,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      borderWidth,
      borderColor: theme.ballMissBorder,
      backgroundColor,
    };
  },
  label: (size: number, isMuted: boolean) => {
    let color: string = palette.onBall;
    if (isMuted) {
      color = theme.ballMissInk;
    }
    return {
      ...fontSizeWithLineHeight(size * 0.45),
      fontWeight: '700' as const,
      fontVariant: ['tabular-nums' as const],
      color,
    };
  },
  row: (gap: number) => ({ flexDirection: 'row' as const, flexWrap: 'wrap' as const, flexShrink: 0, maxWidth: '100%' as const, gap }),
});
