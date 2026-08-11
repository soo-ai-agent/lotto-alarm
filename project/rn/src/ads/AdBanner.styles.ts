import { space } from '../design/tokens';
import type { Theme } from '../design/tokens';

export const adBannerStyles = (theme: Theme) => ({
  slot: {
    backgroundColor: theme.band,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: space.sm,
  },
});
