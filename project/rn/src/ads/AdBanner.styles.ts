import { space } from '../common/design/tokens';
import type { Theme } from '../common/design/tokens';

export const adBannerStyles = (theme: Theme) => ({
  slot: {
    backgroundColor: theme.band,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: space.sm,
  },
});
