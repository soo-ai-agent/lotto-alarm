import { interaction, palette, radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const TAB_SIZE: number = interaction.minTarget;

export const gameTabsStyles = (theme: Theme) => ({
  pressed: { opacity: interaction.pressedOpacity },
  tabRow: { flexDirection: 'row' as const, flexWrap: 'wrap' as const, gap: space.sm, paddingHorizontal: space.xl, paddingTop: space.xl - 4 },
  tab: (isActive: boolean) => {
    let borderColor: string = theme.chevron;
    let backgroundColor: string = 'transparent';
    if (isActive) {
      borderColor = palette.brand;
      backgroundColor = palette.brand;
    }
    return {
      minWidth: TAB_SIZE,
      minHeight: TAB_SIZE,
      paddingHorizontal: space.sm, paddingVertical: space.xs,
      borderRadius: radius.sm,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      borderWidth: 1,
      borderColor,
      backgroundColor,
    };
  },
  tabLabel: (isActive: boolean) => {
    let color: string = theme.sub;
    if (isActive) {
      color = palette.onBrand;
    }
    return {
      ...fontSizeWithLineHeight(fontStep.md),
      fontWeight: '700' as const,
      color,
    };
  },
  addTab: {
    minWidth: TAB_SIZE,
    minHeight: TAB_SIZE,
      paddingHorizontal: space.sm, paddingVertical: space.xs,
    borderRadius: radius.sm,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: 1,
    borderStyle: 'dashed' as const,
    borderColor: theme.chevron,
  },
  addTabLabel: { ...fontSizeWithLineHeight(fontStep.lg), fontWeight: '600' as const, color: theme.sub },
  deleteGame: { minHeight: interaction.minTarget, marginLeft: 'auto' as const, justifyContent: 'center' as const },
  deleteGameLabel: {
    marginLeft: 'auto' as const, ...fontSizeWithLineHeight(fontStep.sm), fontWeight: '600' as const, color: palette.danger
  },
});
