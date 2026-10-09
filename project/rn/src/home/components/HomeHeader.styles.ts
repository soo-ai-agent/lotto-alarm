import { space } from '../../common/design/tokens';

export const homeHeaderStyles = () => ({
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    paddingHorizontal: space.xl,
    paddingTop: space.xl + 4,
  },
});
