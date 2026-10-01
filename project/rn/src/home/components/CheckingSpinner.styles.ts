import { space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const checkingSpinnerStyles = (theme: Theme) => ({
  spinner: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: theme.chevron,
    borderTopColor: theme.sub,
    marginTop: space.sm,
  },
});
