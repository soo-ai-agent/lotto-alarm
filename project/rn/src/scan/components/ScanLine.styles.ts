import { Animated } from 'react-native';
import { palette } from '../../common/design/tokens';
import { FRAME_SIZE } from './ScanFrame.styles';

const SCAN_LINE_TOP: number = 14;

const SCAN_LINE_TRAVEL: number = FRAME_SIZE - SCAN_LINE_TOP - 16;

export const scanLineStyles = () => ({
  line: (progress: Animated.Value) => ({
    position: 'absolute' as const,
    top: SCAN_LINE_TOP,
    left: 12,
    right: 12,
    height: 2,
    borderRadius: 1,
    backgroundColor: palette.brand,
    transform: [{ translateY: progress.interpolate({ inputRange: [0, 1], outputRange: [0, SCAN_LINE_TRAVEL] }) }],
  }),
});
