import { size, typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const gameTabsStyles = (theme: Theme) => ({
  addButton: { marginLeft: 'auto' as const, minHeight: size.tab, justifyContent: 'center' as const },
  addLabel: { ...typeScale.body, fontWeight: '600' as const, color: theme.primary },
});
