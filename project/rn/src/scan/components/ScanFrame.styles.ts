import { camera, radius, space, typeScale, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';

export const FRAME_SIZE: number = 236;
const CORNER: number = 30;

export const scanFrameStyles = () => ({
  scroll: { flex: 1 },
  center: { flexGrow: 1, alignItems: 'center' as const, justifyContent: 'center' as const,
    paddingHorizontal: space.xl, paddingVertical: space.lg },
  frame: { width: FRAME_SIZE, height: FRAME_SIZE },
  corner: (vertical: 'top' | 'bottom', horizontal: 'left' | 'right') => {
    let borderTopWidth: number = 0;
    if (vertical === 'top') {
      borderTopWidth = 3;
    }
    let borderBottomWidth: number = 0;
    if (vertical === 'bottom') {
      borderBottomWidth = 3;
    }
    let borderLeftWidth: number = 0;
    if (horizontal === 'left') {
      borderLeftWidth = 3;
    }
    let borderRightWidth: number = 0;
    if (horizontal === 'right') {
      borderRightWidth = 3;
    }
    return {
      position: 'absolute' as const,
      width: CORNER,
      height: CORNER,
      borderColor: camera.ink,
      [vertical]: 0,
      [horizontal]: 0,
      borderTopWidth,
      borderBottomWidth,
      borderLeftWidth,
      borderRightWidth,
    };
  },
  guide: { textAlign: 'center' as const, color: camera.ink, ...typeScale.body, fontWeight: '600' as const, marginTop: space.xxl - 4 },
  guideSub: { textAlign: 'center' as const, color: camera.sub, ...typeScale.caption, marginTop: 6 },
  rawCodeBox: {
    marginTop: space.lg,
    marginHorizontal: space.lg,
    padding: space.md,
    borderRadius: radius.sm,
    backgroundColor: 'rgba(0,0,0,.72)',
  },
  rawCodeTitle: { color: camera.sub, ...fontSizeWithLineHeight(fontStep.xs), marginBottom: 4 },
  rawCode: { color: camera.ink, ...fontSizeWithLineHeight(fontStep.xs) },
});
