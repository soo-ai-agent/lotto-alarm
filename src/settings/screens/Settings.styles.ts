import { size, space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const SWITCH_ROW_MIN_HEIGHT: number = 60;

export const settingsStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.canvas },
  scroll: { paddingHorizontal: space.screen, paddingBottom: space.xl },
  sectionTitle: {
    ...typeScale.caption, fontWeight: '600' as const, color: theme.muted, paddingTop: space.xl, paddingBottom: space.xs,
  },
  switchRow: {
    minHeight: SWITCH_ROW_MIN_HEIGHT,
    paddingVertical: space.sm,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.md,
  },
  switchTexts: { flexShrink: 1, gap: space.xxs },
  switchTrack: { true: theme.primary, false: theme.outline },
  label: { ...typeScale.body, color: theme.strong },
  note: { ...typeScale.caption, color: theme.muted },
  field: { paddingTop: space.sm, paddingBottom: space.md, gap: space.sm },
  linkRow: {
    minHeight: size.button,
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.md,
  },
  notice: { ...typeScale.caption, color: theme.muted, paddingTop: space.sm },
  linkIconSize: 20,
  linkIconColor: theme.muted,
});
