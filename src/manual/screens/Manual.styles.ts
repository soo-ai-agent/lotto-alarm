import { space, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const manualStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.canvas },
  scroll: { paddingBottom: space.md },
  body: { marginTop: space.sm, paddingHorizontal: space.screen, gap: space.md },
  footer: { paddingTop: space.md, paddingHorizontal: space.screen, paddingBottom: space.xl, gap: space.sm },
  hint: { ...typeScale.caption, color: theme.muted, textAlign: 'center' as const },
});
