import { palette, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const settingSwitchRowStyles = (theme: Theme) => ({
  row: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.md,
    paddingHorizontal: space.xl,
    paddingVertical: space.lg,
  },
  rowText: { flex: 1 },
  rowTitle: { flexShrink: 1, ...typeScale.body, fontWeight: '600' as const, color: theme.ink },
  rowBody: { ...typeScale.caption, color: theme.sub, marginTop: 2 },
  switchTrack: { false: theme.ballMissBorder, true: palette.brand },
});
