import { radius, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const CAMERA_BG = '#131519';
const OVERLAY = 'rgba(0,0,0,.45)';
const ON_CAMERA = '#FFFFFF';
const FRAME_SIZE = 236;
const CORNER = 30;

export const scanStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: CAMERA_BG },
  cameraOverlay: { flex: 1 },
  header: { height: 48, alignItems: 'flex-end' as const, justifyContent: 'center' as const, paddingHorizontal: space.lg, zIndex: 5 },
  closeButton: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: 'rgba(255,255,255,.14)',
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
  },
  closeLabel: { color: ON_CAMERA, fontSize: 18 },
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
  guide: { color: ON_CAMERA, fontSize: 18, fontWeight: '600' as const, marginTop: space.xxl - 4 },
  guideSub: { color: 'rgba(255,255,255,.55)', fontSize: 14.5, marginTop: 6 },
  rawCodeBox: {
    marginTop: space.lg,
    marginHorizontal: space.lg,
    padding: space.md,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(0,0,0,.72)',
  },
  rawCodeTitle: { color: 'rgba(255,255,255,.55)', fontSize: 12, marginBottom: 4 },
  rawCode: { color: '#FFFFFF', fontSize: 13 },
  manualWrap: { paddingBottom: 52, alignItems: 'center' as const },
  manualLabel: {
    fontSize: 16,
    fontWeight: '600' as const,
    color: 'rgba(255,255,255,.8)',
    paddingHorizontal: space.xl - 4,
    paddingVertical: space.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,.28)',
    borderRadius: radius.pill,
    overflow: 'hidden' as const,
  },
  overlay: { flex: 1, backgroundColor: OVERLAY, justifyContent: 'flex-end' as const },
  sheet: {
    backgroundColor: theme.bg,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: space.xl,
    paddingBottom: 40,
  },
  sheetTitle: { fontSize: 24, fontWeight: '700' as const, letterSpacing: -0.4, color: theme.ink },
  sheetBody: { fontSize: 16, color: theme.sub, marginTop: 6, marginBottom: space.xl - 4 },
});
