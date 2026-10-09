import { ballSize, palette, radius, space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const scanConfirmSheetStyles = (theme: Theme) => ({
  gameList: {
    backgroundColor: theme.fill,
    borderRadius: radius.lg,
    marginTop: space.lg,
    marginBottom: space.xl - 4,
    paddingHorizontal: space.md + 2,
    paddingVertical: space.xs,
  },
  gameRow: { gap: space.xs + 2, paddingVertical: 9 },
  gameLabel: { ...fontSizeWithLineHeight(15.5), fontWeight: '700' as const, color: theme.ink },
  gameMode: { ...fontSizeWithLineHeight(14), fontWeight: '400' as const, color: theme.sub },
  actions: { flexDirection: 'row' as const, gap: space.sm + 2 },
  rescanButton: {
    flex: 1,
    alignItems: 'center' as const,
    backgroundColor: theme.secondaryBg,
    paddingVertical: space.lg - 1,
    borderRadius: radius.md,
  },
  rescanLabel: { color: theme.secondaryInk, ...fontSizeWithLineHeight(18), fontWeight: '700' as const },
  saveButton: {
    flex: 1.6,
    alignItems: 'center' as const,
    backgroundColor: palette.brand,
    paddingVertical: space.lg - 1,
    borderRadius: radius.md,
  },
  saveLabel: { color: palette.onBrand, ...fontSizeWithLineHeight(18), fontWeight: '700' as const },
  ballSize: ballSize.sheet,
  ballGap: 4,
});
