import { palette, radius, space } from '../../common/design/tokens';
const ON_CAMERA = '#FFFFFF';

export const cameraPermissionNoticeStyles = () => ({
  permissionBox: { flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const, gap: space.lg },
  permissionText: { color: ON_CAMERA, fontSize: 18, fontWeight: '600' as const },
  permissionButton: { backgroundColor: palette.brand, paddingHorizontal: space.xl, paddingVertical: space.md, borderRadius: radius.sm },
  permissionButtonLabel: { color: palette.onBrand, fontWeight: '700' as const },
});
