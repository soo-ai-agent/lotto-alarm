import { ballSize, palette, radius, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const scanConfirmSheetStyles = (theme: Theme) => ({
  sheetGameList: {
    backgroundColor: theme.fill,
    borderRadius: radius.lg,
    marginTop: space.lg,
    marginBottom: space.xl - 4,
    paddingHorizontal: space.md + 2,
    paddingVertical: space.xs,
  },
  sheetGameRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: space.sm + 2,
    paddingVertical: 9,
  },
  sheetGameLabel: { width: 36, fontSize: 15.5, fontWeight: '700' as const, color: theme.ink },
  sheetGameMode: { fontSize: 14, fontWeight: '400' as const, color: theme.sub },
  sheetActions: { flexDirection: 'row' as const, gap: space.sm + 2 },
  sheetRescan: {
    flex: 1,
    alignItems: 'center' as const,
    backgroundColor: theme.secondaryBg,
    paddingVertical: space.lg - 1,
    borderRadius: radius.md,
  },
  sheetRescanLabel: { color: theme.secondaryInk, fontSize: 18, fontWeight: '700' as const },
  sheetSave: {
    flex: 1.6,
    alignItems: 'center' as const,
    backgroundColor: palette.brand,
    paddingVertical: space.lg - 1,
    borderRadius: radius.md,
  },
  sheetSaveLabel: { color: palette.onBrand, fontSize: 18, fontWeight: '700' as const },
  sheetBallSize: ballSize.sheet,
});
