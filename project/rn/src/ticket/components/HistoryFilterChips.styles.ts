import { palette, radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const historyFilterChipsStyles = (theme: Theme) => ({
  bar: { flexDirection: 'row' as const, gap: space.sm, paddingHorizontal: space.xl, paddingBottom: space.sm },
  chip: (isSelected: boolean) => ({
    paddingHorizontal: space.md + 2,
    paddingVertical: space.sm - 1,
    borderRadius: radius.pill,
    backgroundColor: isSelected ? palette.brand : theme.band,
  }),
  label: (isSelected: boolean) => ({
    ...typeScale.caption,
    fontWeight: '700' as const,
    color: isSelected ? palette.onBrand : theme.sub,
  }),
});
