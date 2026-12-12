import { space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const scanDuplicatedStyles = (theme: Theme) => ({
  texts: { gap: space.xs },
  title: { ...typeScale.title, color: theme.strong },
  meta: { ...typeScale.caption, color: theme.muted },
  actions: { gap: space.sm },
});
