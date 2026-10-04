import { palette, radius, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const homeStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    paddingHorizontal: space.xl,
    paddingTop: space.xl + 4,
  },
  scroll: { paddingBottom: space.xl },
  scrollEmpty: { flexGrow: 1, paddingBottom: space.xl },
  spinner: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: theme.chevron,
    borderTopColor: theme.sub,
    marginTop: space.sm,
  },
  ctaWrap: { paddingHorizontal: space.xl, paddingVertical: space.md },
  cta: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: palette.brand,
    paddingVertical: space.lg,
    borderRadius: radius.lg,
  },
  ctaLabel: { fontSize: 19.5, fontWeight: '700' as const, color: palette.onBrand },
});
