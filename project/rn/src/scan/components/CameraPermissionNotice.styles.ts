import { camera, palette, radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';

export const cameraPermissionNoticeStyles = () => ({
  screen: { flex: 1, backgroundColor: camera.bg },
  permissionBox: { flexGrow: 1, padding: space.xl, alignItems: 'center' as const, justifyContent: 'center' as const, gap: space.lg },
  permissionText: { textAlign: 'center' as const, color: camera.ink, ...fontSizeWithLineHeight(fontStep.md), fontWeight: '600' as const },
  permissionButton: {
    backgroundColor: palette.brand,
    paddingHorizontal: space.xl,
    paddingVertical: space.md,
    borderRadius: radius.sm,
  },
  permissionButtonLabel: { ...typeScale.body, color: palette.onBrand, fontWeight: '700' as const },
  closeLabel: { color: camera.sub, ...fontSizeWithLineHeight(fontStep.sm), marginTop: 6 },
});
