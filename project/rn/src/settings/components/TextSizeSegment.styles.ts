import { palette, radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const textSizeSegmentStyles = (theme: Theme) => ({
  rowTitle: { ...typeScale.body, fontWeight: '600' as const, color: theme.ink },
  textSizeBlock: { paddingHorizontal: space.xl, paddingVertical: space.lg, gap: space.md },
  segment: { flexDirection: 'row' as const, gap: space.sm },
  segmentItem: (isSelected: boolean) => ({
    flex: 1,
    alignItems: 'center' as const,
    paddingVertical: space.md,
    borderRadius: radius.sm,
    backgroundColor: isSelected ? palette.brand : theme.secondaryBg,
  }),
  segmentLabel: (isSelected: boolean) => ({
    ...typeScale.body,
    fontWeight: '600' as const,
    color: isSelected ? palette.onBrand : theme.secondaryInk,
  }),
});
