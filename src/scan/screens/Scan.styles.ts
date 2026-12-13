import { StyleSheet } from 'react-native';
import { palette, radius, size, space, typeScale } from '../../common/design/tokens';

/** 다크 모드 설정과 상관없이 늘 어두운 화면이라 테마를 받지 않는다 */
export const scanStyles = () => ({
  screen: { flex: 1, backgroundColor: palette.camera },
  camera: StyleSheet.absoluteFill,
  overlay: { flex: 1, backgroundColor: palette.cameraDim },
  manualWrap: { paddingHorizontal: space.screen, paddingBottom: space.xxl },
  manualButton: {
    minHeight: size.button,
    paddingHorizontal: space.md,
    borderRadius: radius.control,
    borderWidth: 1,
    borderColor: palette.cameraLine,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  manualLabel: { ...typeScale.body, fontWeight: '600' as const, textAlign: 'center' as const, color: palette.onCamera },
});
