import { space } from '../../common/design/tokens';

export const homeHeaderStyles = () => ({
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    gap: space.md,
    paddingHorizontal: space.xl,
    paddingTop: space.lg,
  },
});
