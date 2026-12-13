import { palette, space, tabularNumbers, typeScale } from '../../common/design/tokens';
import { ballColor } from '../../common/components/Ball.styles';
import type { Theme } from '../../common/design/tokens';

const COLUMNS: number = 7;
const DIMMED_OPACITY: number = 0.4;

export const numberPadStyles = (theme: Theme) => ({
  /** 한 줄 7칸 — 키 지름이 칸 사이 간격까지 빼고 정해져 7개가 정확히 한 줄에 든다 */
  grid: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.xs },
  /**
   * 키 지름은 화면 폭에서 7칸과 칸 사이 간격을 뺀 만큼 — 들어가는 한 가장 크게 누를 수 있게.
   * 폭 100% + aspectRatio 로 두면 maxWidth 에 폭만 눌리고 높이는 그대로여서 세로로 긴 원이 됐다
   */
  key: (value: number, isSelected: boolean, isDimmed: boolean, windowWidth: number) => {
    const diameter: number = Math.floor((windowWidth - space.screen * 2 - space.xs * (COLUMNS - 1)) / COLUMNS);
    const key = {
      width: diameter,
      height: diameter,
      borderRadius: diameter / 2,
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
