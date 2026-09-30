import { palette, radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

/** 원 지름 — 안의 톱니가 옆 글자 높이만큼 커도 여백이 남는 크기 */
const SETTINGS_BUTTON_SIZE = 40;
/** 원은 작아도 누르는 영역은 권장 최소 크기(44)를 지킨다 */
const TOUCH_TARGET_SIZE = 44;
/**
 * ⚙︎ 글리프는 글자 칸의 65% 만 그린다(실측 17pt 에서 29px vs 한글 45px).
 * 옆 앱 이름 글자 높이와 맞추려면 글자 크기를 그만큼 키워야 한다.
 */
const GEAR_GLYPH_SCALE = 1.5;
/** 앱 이름 앞 로고 그림(assets/logo-mark.png) — 그림 파일과 같은 비율 */
const LOGO_MARK_WIDTH = 40;
const LOGO_MARK_HEIGHT = 36;

/** 빈 화면 용지 그림 속 공 — 스플래시에서 튀는 공(26)과 같은 크기 */
const EMPTY_ART_BALL_SIZE = 26;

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
  logo: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  logoMark: { width: LOGO_MARK_WIDTH, height: LOGO_MARK_HEIGHT },
  logoName: { ...typeScale.section, fontSize: 21, fontWeight: '800' as const, color: theme.ink },
  /** QR 스캔 버튼과 같은 색의 원 */
  settingsButton: {
    width: SETTINGS_BUTTON_SIZE,
    height: SETTINGS_BUTTON_SIZE,
    borderRadius: radius.pill,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    backgroundColor: palette.brand,
  },
  /** 톱니는 옆 로고 글자와 같은 높이 — 글자 크기 설정도 같이 따른다 */
  settingsIcon: { fontSize: typeScale.section.fontSize * GEAR_GLYPH_SCALE, color: palette.onBrand },
  settingsHitSlop: (TOUCH_TARGET_SIZE - SETTINGS_BUTTON_SIZE) / 2,
  scroll: { paddingBottom: space.xl },
  scrollEmpty: { flexGrow: 1, paddingBottom: space.xl },
  hero: { paddingHorizontal: space.xl, paddingTop: space.xl + 4 },
  currentLabel: { ...typeScale.label, color: palette.brand },
  headline: { ...typeScale.headline, color: theme.ink },
  subline: { fontSize: 17, color: theme.sub, marginTop: space.sm },
  moreGamesButton: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: space.xs,
    marginHorizontal: space.xl,
    marginTop: space.md,
    paddingVertical: space.md + 2,
    borderRadius: radius.md,
    backgroundColor: theme.band,
  },
  moreGamesLabel: { ...typeScale.body, fontWeight: '700' as const, color: theme.secondaryInk },
  moreGamesChevron: { fontSize: 18, color: theme.sub },
  currentHeader: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    marginBottom: space.sm,
  },
  currentHeaderLeft: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  statusChip: {
    fontSize: 14,
    fontWeight: '600' as const,
    color: theme.sub,
    backgroundColor: theme.band,
    paddingHorizontal: space.sm,
    paddingVertical: 3,
    borderRadius: radius.pill,
    overflow: 'hidden' as const,
  },
  historyChip: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    gap: 2,
    backgroundColor: theme.band,
    paddingHorizontal: space.sm + 2,
    paddingVertical: 6,
    borderRadius: radius.pill,
  },
  historyChipLabel: { fontSize: 15, fontWeight: '600' as const, color: theme.sub },
  chevron: { color: theme.chevron, fontSize: 17 },
  inlineError: {
    flexDirection: 'row' as const,
    alignItems: 'center' as const,
    justifyContent: 'space-between' as const,
    marginHorizontal: space.xl,
    marginTop: space.md,
    paddingHorizontal: space.md,
    paddingVertical: 9,
    backgroundColor: theme.fill,
    borderRadius: radius.sm - 2,
  },
  inlineErrorText: { ...typeScale.caption, color: theme.sub },
  inlineErrorAction: { fontSize: 14.5, fontWeight: '700' as const, color: palette.highlight },
  myNumbersLabel: { ...typeScale.section, color: theme.ink },
  myNumbersHeader: {
    flexDirection: 'row' as const,
    alignItems: 'baseline' as const,
    gap: space.sm,
    paddingHorizontal: space.xl,
    paddingTop: space.xl - 2,
  },
  ticketCount: { ...typeScale.caption, color: theme.sub },
  ticketBlock: { paddingTop: space.sm },
  ticketHeader: { ...typeScale.caption, color: theme.sub, paddingTop: space.sm },
  ticketDivider: { height: 1, backgroundColor: theme.band, marginHorizontal: space.xl, marginTop: space.md },
  gameList: { paddingHorizontal: space.xl },
  /** 판정 뒤에만 색이 생긴다 — 당첨은 진한 회색 카드, 낙첨은 옅은 카드 */
  gameRow: (isJudged: boolean, hasPrize: boolean) => ({
    paddingVertical: space.md + 2,
    marginVertical: isJudged ? space.xs + 2 : 0,
    paddingHorizontal: isJudged ? space.md : 0,
    marginHorizontal: isJudged ? -space.md : 0,
    borderRadius: isJudged ? radius.md : 0,
    backgroundColor: !isJudged ? 'transparent' : hasPrize ? theme.band : theme.fill,
  }),
  gameHeader: {
    flexDirection: 'row' as const,
    alignItems: 'baseline' as const,
    justifyContent: 'space-between' as const,
    marginBottom: 9,
  },
  gameLabelBox: { flexDirection: 'row' as const, alignItems: 'baseline' as const, gap: space.sm },
  gameLabel: { fontSize: 18, fontWeight: '700' as const, color: theme.ink },
  gameMode: { fontSize: 14, color: theme.sub },
  localOnly: { ...typeScale.caption, color: theme.faint, textAlign: 'center' as const },
  sublineRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: space.sm },
  spinner: {
    width: 13,
    height: 13,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: theme.chevron,
    borderTopColor: theme.sub,
    marginTop: space.sm,
  },
  emptyBody: {
    flex: 1,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingHorizontal: 40,
    /** 작은 화면에서도 위 안내 문장과 붙지 않게 */
    paddingTop: space.xl,
    paddingBottom: 150,
  },
  emptyArt: {
    width: 220,
    height: 128,
    borderWidth: 2,
    borderStyle: 'dashed' as const,
    borderColor: theme.chevron,
    borderRadius: 16,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    gap: space.md,
    marginBottom: space.xl - 4,
  },
  emptyArtBallRow: { flexDirection: 'row' as const, gap: 7 },
  emptyArtBall: (color: string) => ({
    width: EMPTY_ART_BALL_SIZE,
    height: EMPTY_ART_BALL_SIZE,
    borderRadius: EMPTY_ART_BALL_SIZE / 2,
    backgroundColor: color,
  }),
  emptyArtBar: { width: 96, height: 7, borderRadius: 4, backgroundColor: theme.band },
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
