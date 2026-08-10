import { palette } from '../../design/tokens';
import type { Theme } from '../../design/tokens';

export const gameResultStyles = (theme: Theme) => ({
  container: { alignItems: 'flex-start' as const },
  neutral: { fontSize: 12.5, fontWeight: '400' as const, color: theme.sub },
  pending: { fontSize: 12.5, fontWeight: '400' as const, color: theme.faint },
  rank: (isHighlight: boolean) => ({
    fontSize: 12.5,
    fontWeight: '700' as const,
    color: isHighlight ? palette.highlight : theme.ink,
  }),
});
