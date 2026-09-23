import { palette } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const gameResultStyles = (theme: Theme) => ({
  container: (isSingleLine: boolean) =>
    isSingleLine
      ? { flexDirection: 'row' as const, gap: 4 }
      : { alignItems: 'flex-start' as const },
  neutral: { fontSize: 17, fontWeight: '400' as const, color: theme.sub },
  pending: { fontSize: 17, fontWeight: '400' as const, color: theme.faint },
  rank: (isHighlight: boolean) => ({
    fontSize: 17,
    fontWeight: '700' as const,
    color: isHighlight ? palette.highlight : theme.ink,
  }),
});
