import { space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const ticketDeleteSheetStyles = (theme: Theme) => ({
  texts: { gap: space.xs },
  title: { ...typeScale.title, color: theme.strong },
  meta: { ...typeScale.caption, color: theme.muted },
  body: { ...typeScale.body, color: theme.muted, marginTop: space.xs },
  actions: { gap: space.sm },
});
