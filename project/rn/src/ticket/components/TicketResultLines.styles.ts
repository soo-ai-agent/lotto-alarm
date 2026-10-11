import { space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const ticketResultLinesStyles = (theme: Theme) => ({
  wrap: { paddingHorizontal: space.xl, paddingTop: space.lg },
  claimNotice: { ...typeScale.caption, color: theme.sub },
});
