import { palette } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const gameResultStyles = (theme: Theme) => ({
  /** 등수와 금액은 왼쪽 정렬한 블록. 상세에서는 한 줄로 붙인다 */
  container: (isSingleLine: boolean) =>
    isSingleLine
      ? { flexDirection: 'row' as const, gap: 4 }
      : { alignItems: 'flex-start' as const },
  neutral: { fontSize: 12.5, fontWeight: '400' as const, color: theme.sub },
  pending: { fontSize: 12.5, fontWeight: '400' as const, color: theme.faint },
  rank: (isHighlight: boolean) => ({
    fontSize: 12.5,
    fontWeight: '700' as const,
    color: isHighlight ? palette.highlight : theme.ink,
  }),
});
