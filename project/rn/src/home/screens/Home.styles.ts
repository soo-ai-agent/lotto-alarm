import { palette, radius, space, fontSizeWithLineHeight, fontStep } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

export const homeStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  scroll: { paddingBottom: space.xl },
  scrollEmpty: { flexGrow: 1, paddingBottom: space.xl },
  drawCardSpacing: { marginTop: space.lg },
  /** 아래 광고 배너와 붙으면 버튼을 누르려다 광고를 누른다 — AdMob 실수 클릭 정책 */
  ctaWrap: { paddingHorizontal: space.xl, paddingTop: space.md, paddingBottom: space.xl },
  cta: {
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: palette.brand,
    paddingVertical: space.lg,
    borderRadius: radius.lg,
  },
  ctaLabel: { ...fontSizeWithLineHeight(fontStep.lg), fontWeight: '700' as const, color: palette.onBrand },
});
