import { palette, radius, space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const TAB_SIZE: number = 40;

export const gameTabsStyles = (theme: Theme) => ({
  tabRow: { flexDirection: 'row' as const, gap: space.sm, paddingHorizontal: space.xl, paddingTop: space.xl - 4 },
  tab: (isActive: boolean) => {
    let borderColor: string = theme.chevron;
    let backgroundColor: string = 'transparent';
    if (isActive) {
      borderColor = theme.ink;
      backgroundColor = theme.ink;
    }
    return {
      width: TAB_SIZE,
      height: TAB_SIZE,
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
      color = theme.bg;
    }
    return {
      ...fontSizeWithLineHeight(17),
      fontWeight: '700' as const,
      color,
    };
  },
  addTab: {
    width: TAB_SIZE,
    height: TAB_SIZE,
    borderRadius: radius.sm,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: 1,
    borderStyle: 'dashed' as const,
    borderColor: theme.chevron,
  },
  addTabLabel: { ...fontSizeWithLineHeight(22), fontWeight: '600' as const, color: theme.sub },
  deleteGame: { marginLeft: 'auto' as const, justifyContent: 'center' as const },
  deleteGameLabel: {
    marginLeft: 'auto' as const, ...fontSizeWithLineHeight(15), fontWeight: '600' as const, color: palette.danger
  },
});
