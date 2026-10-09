import { Dimensions } from 'react-native';
import { space } from '../../common/design/tokens';

const GRID_COLUMNS: number = 7;
const GRID_GAP: number = space.xs;
const GRID_PADDING: number = space.lg;
/** 줄을 7칸으로 채우도록 화면 폭에서 원 크기를 정한다 */
const KEY_SIZE: number = Math.floor(
  (Dimensions.get('window').width - GRID_PADDING * 2 - GRID_GAP * (GRID_COLUMNS - 1)) / GRID_COLUMNS,
);
const DIMMED_OPACITY: number = 0.35;

export const numberPadStyles = () => ({
  keyGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: GRID_GAP,
    paddingHorizontal: GRID_PADDING,
    paddingTop: space.md,
  },
  key: (isDimmed: boolean) => {
    let opacity: number = 1;
    if (isDimmed) {
      opacity = DIMMED_OPACITY;
    }
    return { opacity };
  },
  keySize: KEY_SIZE,
});
