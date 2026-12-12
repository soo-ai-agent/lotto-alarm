import { palette, size, space, tabularNumbers, typeScale } from '../../common/design/tokens';
import { ballColor } from '../../common/components/Ball.styles';
import type { Theme } from '../../common/design/tokens';

const COLUMNS: number = 7;
const DIMMED_OPACITY: number = 0.4;

export const numberPadStyles = (theme: Theme) => ({
  grid: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, rowGap: space.xs },
  /** 한 줄 7칸 — 칸은 폭을 고르게 나누고 그 가운데에 동그란 키를 둔다 */
  cell: { width: `${100 / COLUMNS}%` as const, alignItems: 'center' as const },
  /** 키는 글자 크기 설정을 따라 커지지 않는다 — 7칸이 320pt 폭에도 들어가야 한다 */
  key: (value: number, isSelected: boolean, isDimmed: boolean) => {
    const key = {
      width: '100%' as const,
      maxWidth: size.touch,
      aspectRatio: 1,
      borderRadius: size.touch / 2,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
    };
    if (isSelected) {
      return { ...key, backgroundColor: ballColor(value) };
    }
    let opacity: number = 1;
    if (isDimmed) {
      opacity = DIMMED_OPACITY;
    }
    return { ...key, borderWidth: 1, borderColor: theme.line, opacity };
  },
  keyLabel: (isSelected: boolean) => {
    if (isSelected) {
      return { ...typeScale.body, ...tabularNumbers, fontWeight: '700' as const, color: palette.ballInk };
    }
    return { ...typeScale.body, ...tabularNumbers, fontWeight: '500' as const, color: theme.strong };
  },
});
