import { camera, palette, radius, space, typeScale, fontSizeWithLineHeight } from '../../common/design/tokens';

export const cameraPermissionNoticeStyles = () => ({
  screen: { flex: 1, backgroundColor: camera.bg },
  permissionBox: { flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const, gap: space.lg },
  permissionText: { color: camera.ink, ...fontSizeWithLineHeight(18), fontWeight: '600' as const },
  permissionButton: {
    backgroundColor: palette.brand,
    paddingHorizontal: space.xl,
    paddingVertical: space.md,
    borderRadius: radius.sm,
  },
  permissionButtonLabel: { ...typeScale.micro, color: palette.onBrand, fontWeight: '700' as const },
  closeLabel: { color: camera.sub, ...fontSizeWithLineHeight(14.5), marginTop: 6 },
});
