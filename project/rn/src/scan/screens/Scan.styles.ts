import { StyleSheet } from 'react-native';
import { camera, radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';


export const scanStyles = () => ({
  screen: { flex: 1, backgroundColor: camera.bg },
  camera: StyleSheet.absoluteFill,
  cameraOverlay: { flex: 1 },
  header: {
    height: 48,
    alignItems: 'flex-start' as const,
    justifyContent: 'center' as const,
    paddingHorizontal: space.lg,
    zIndex: 5,
  },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,.14)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  /** 닫기 원이 34pt 라 사방으로 5pt 늘려 누르는 영역 44pt 를 지킨다 */
  closeHitSlop: 5,
  closeLabel: { color: camera.ink, ...fontSizeWithLineHeight(fontStep.md) },
  manualWrap: { paddingBottom: space.xl, alignItems: 'center' as const },
  manualLabel: {
    ...fontSizeWithLineHeight(fontStep.sm),
    fontWeight: '600' as const,
    color: 'rgba(255,255,255,.8)',
    paddingHorizontal: space.xl - 4,
    paddingVertical: space.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,.28)',
    borderRadius: radius.pill,
    overflow: 'hidden' as const,
  },
});
