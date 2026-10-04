import { palette } from '../../common/design/tokens';

const FRAME_SIZE = 236;
const SCAN_LINE_TOP = 14;

export const SCAN_LINE_TRAVEL = FRAME_SIZE - SCAN_LINE_TOP - 16;

export const scanLineStyles = () => ({
  line: {
    position: 'absolute' as const,
    top: SCAN_LINE_TOP,
    left: 12,
    right: 12,
    height: 2,
    borderRadius: 1,
    backgroundColor: palette.brand,
  },
});
