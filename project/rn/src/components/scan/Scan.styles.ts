import { palette, radius, space, type as typeScale } from '../../design/tokens';
import type { Theme } from '../../design/tokens';

const CAMERA_BG = '#131519';
const OVERLAY = 'rgba(0,0,0,.45)';
const ON_CAMERA = '#FFFFFF';
const FRAME_SIZE = 236;
const CORNER = 30;

export const scanStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: CAMERA_BG },
  header: { height: 48, alignItems: 'flex-end' as const, justifyContent: 'center' as const, paddingHorizontal: space.lg, zIndex: 5 },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,.14)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  closeLabel: { color: ON_CAMERA, fontSize: 15 },
  center: { flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const, marginTop: -30 },
  frame: { width: FRAME_SIZE, height: FRAME_SIZE },
  corner: (vertical: 'top' | 'bottom', horizontal: 'left' | 'right') => ({
    position: 'absolute' as const,
    width: CORNER,
    height: CORNER,
    borderColor: ON_CAMERA,
    [vertical]: 0,
    [horizontal]: 0,
    borderTopWidth: vertical === 'top' ? 3 : 0,
    borderBottomWidth: vertical === 'bottom' ? 3 : 0,
    borderLeftWidth: horizontal === 'left' ? 3 : 0,
    borderRightWidth: horizontal === 'right' ? 3 : 0,
  }),
  guide: { color: ON_CAMERA, fontSize: 15, fontWeight: '600' as const, marginTop: space.xxl - 4 },
  guideSub: { color: 'rgba(255,255,255,.55)', fontSize: 12, marginTop: 6 },
  manualWrap: { paddingBottom: 52, alignItems: 'center' as const },
  manualLabel: {
    fontSize: 13.5,
    fontWeight: '600' as const,
    color: 'rgba(255,255,255,.8)',
    paddingHorizontal: space.xl - 4,
    paddingVertical: space.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,.28)',
    borderRadius: radius.pill,
    overflow: 'hidden' as const,
  },
  permissionBox: { flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const, gap: space.lg },
  permissionText: { color: ON_CAMERA, fontSize: 15, fontWeight: '600' as const },
  permissionButton: { backgroundColor: palette.brand, paddingHorizontal: space.xl, paddingVertical: space.md, borderRadius: radius.sm },
  permissionButtonLabel: { color: palette.onBrand, fontWeight: '700' as const },
  overlay: { flex: 1, backgroundColor: OVERLAY, justifyContent: 'flex-end' as const },
  sheet: {
    backgroundColor: theme.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: space.xl,
    paddingBottom: 40,
  },
  sheetTitle: { fontSize: 20, fontWeight: '700' as const, letterSpacing: -0.4, color: theme.ink },
  sheetBody: { fontSize: 13.5, color: theme.sub, marginTop: 6, marginBottom: space.xl - 4 },
  sheetPrimary: {
    alignItems: 'center' as const,
    backgroundColor: theme.ink,
    paddingVertical: space.lg - 2,
    borderRadius: radius.md,
  },
  sheetPrimaryLabel: { color: theme.bg, fontSize: 14.5, fontWeight: '700' as const },
  sheetSecondary: { alignItems: 'center' as const, paddingVertical: space.md },
  sheetSecondaryLabel: { color: theme.sub, fontSize: 13.5, fontWeight: '600' as const },
  caption: { ...typeScale.caption, color: theme.faint },
});
