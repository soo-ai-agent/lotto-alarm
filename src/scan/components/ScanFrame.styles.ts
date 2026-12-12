import { palette, radius, space, typeScale } from '../../common/design/tokens';

const FRAME_SIZE: number = 240;
const CORNER_SIZE: number = 40;
const CORNER_WIDTH: number = 3;
const CORNER_RADIUS: number = 12;

const corner = {
  position: 'absolute' as const,
  width: CORNER_SIZE,
  height: CORNER_SIZE,
  borderColor: palette.onCamera,
};

export const scanFrameStyles = () => ({
  center: { flex: 1, alignItems: 'center' as const, justifyContent: 'center' as const, gap: space.screen },
  frame: { width: FRAME_SIZE, height: FRAME_SIZE },
  cornerTopLeft: {
    ...corner, top: 0, left: 0, borderTopWidth: CORNER_WIDTH, borderLeftWidth: CORNER_WIDTH,
    borderTopLeftRadius: CORNER_RADIUS,
  },
  cornerTopRight: {
    ...corner, top: 0, right: 0, borderTopWidth: CORNER_WIDTH, borderRightWidth: CORNER_WIDTH,
    borderTopRightRadius: CORNER_RADIUS,
  },
  cornerBottomLeft: {
    ...corner, bottom: 0, left: 0, borderBottomWidth: CORNER_WIDTH, borderLeftWidth: CORNER_WIDTH,
    borderBottomLeftRadius: CORNER_RADIUS,
  },
  cornerBottomRight: {
    ...corner, bottom: 0, right: 0, borderBottomWidth: CORNER_WIDTH, borderRightWidth: CORNER_WIDTH,
    borderBottomRightRadius: CORNER_RADIUS,
  },
  guide: { ...typeScale.body, marginHorizontal: space.xl, textAlign: 'center' as const, color: palette.onCamera },
  rawCodeBox: {
    marginHorizontal: space.lg,
    padding: space.md,
    borderRadius: radius.control,
    backgroundColor: palette.scrim,
    gap: space.xs,
  },
  rawCode: { ...typeScale.caption, color: palette.onCamera },
});
