import { interaction, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const SLOT_SIZE: number = interaction.minTarget;

export const numberSlotsStyles = (theme: Theme) => ({
  pressed: { opacity: interaction.pressedOpacity },
  slotRow: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    alignItems: 'center' as const,
    gap: space.xs,
    paddingHorizontal: space.lg,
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
  clearButton: { minHeight: interaction.minTarget, marginLeft: 'auto' as const, justifyContent: 'center' as const },
  clearLabel: {
    marginLeft: 'auto' as const, ...fontSizeWithLineHeight(fontStep.sm), fontWeight: '600' as const, color: theme.sub
  },
  slotSize: SLOT_SIZE,
});
