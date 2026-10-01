import { palette, radius, space } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';



export const homeStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  /** 왼쪽 로고, 오른쪽 설정 버튼 */
  header: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    paddingHorizontal: space.xl,
    paddingTop: space.xl + 4,
  },
  /** QR 스캔 버튼과 같은 색의 원 */
  /** 톱니는 옆 로고 글자와 같은 높이 — 글자 크기 설정도 같이 따른다 */
  scroll: { paddingBottom: space.xl },
  scrollEmpty: { flexGrow: 1, paddingBottom: space.xl },
  /** 판정 뒤에만 색이 생긴다 — 당첨은 진한 회색 카드, 낙첨은 옅은 카드 */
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
