import { space, fontSizeWithLineHeight } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const SLOT_SIZE: number = 42;

export const numberSlotsStyles = (theme: Theme) => ({
  slotRow: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 5,
    paddingHorizontal: space.xl,
    paddingTop: 22,
  },
  emptySlot: {
    width: SLOT_SIZE,
    height: SLOT_SIZE,
    borderRadius: SLOT_SIZE / 2,
    borderWidth: 1,
    borderStyle: 'dashed' as const,
    borderColor: theme.chevron,
  },
  clearLabel: {
    marginLeft: 'auto' as const, ...fontSizeWithLineHeight(15), fontWeight: '600' as const, color: theme.sub
  },
  slotSize: SLOT_SIZE,
});
