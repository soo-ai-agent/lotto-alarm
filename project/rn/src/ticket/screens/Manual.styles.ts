import { Dimensions } from 'react-native';
import { palette, radius, space, type as typeScale } from '../../common/design/tokens';
import type { Theme } from '../../common/design/tokens';

const SLOT_SIZE = 38;
const TAB_SIZE = 40;
const GRID_COLUMNS = 7;
const GRID_GAP = space.sm;

/** 1~45 를 한 줄에 7칸씩. 세로 고정이라 진입 시 폭 한 번만 읽는다 */
const KEY_SIZE = Math.floor(
  (Dimensions.get('window').width - space.xl * 2 - GRID_GAP * (GRID_COLUMNS - 1)) / GRID_COLUMNS,
);

export const manualStyles = (theme: Theme) => ({
  screen: { flex: 1, backgroundColor: theme.bg },
  navBar: { height: 48, flexDirection: 'row' as const, alignItems: 'center' as const, paddingHorizontal: space.md },
  backButton: { width: 32, height: 32, alignItems: 'center' as const, justifyContent: 'center' as const },
  backLabel: { fontSize: 22, color: theme.ink },
  navTitle: { flex: 1, textAlign: 'center' as const, fontSize: 16, fontWeight: '700' as const, color: theme.ink, marginRight: 32 },
  scroll: { paddingBottom: 100 },
  header: { paddingHorizontal: space.xl, paddingTop: space.sm },
  headline: { ...typeScale.headline, color: theme.ink },
  subline: { fontSize: 14, color: theme.sub, marginTop: space.sm },
  tabRow: { flexDirection: 'row' as const, gap: space.sm, paddingHorizontal: space.xl, paddingTop: space.xl - 4 },
  tab: (isActive: boolean) => ({
    width: TAB_SIZE,
    height: TAB_SIZE,
    borderRadius: radius.sm,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: 1,
    borderColor: isActive ? theme.ink : theme.chevron,
    backgroundColor: isActive ? theme.ink : 'transparent',
  }),
  tabLabel: (isActive: boolean) => ({ fontSize: 14, fontWeight: '700' as const, color: isActive ? theme.bg : theme.sub }),
  addTab: {
    width: TAB_SIZE,
    height: TAB_SIZE,
    borderRadius: radius.sm,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: 1,
    borderStyle: 'dashed' as const,
    borderColor: theme.chevron,
  },
  addTabLabel: { fontSize: 18, fontWeight: '600' as const, color: theme.sub },
  slotRow: { flexDirection: 'row' as const, alignItems: 'center' as const, gap: 7, paddingHorizontal: space.xl, paddingTop: 22 },
  emptySlot: {
    width: SLOT_SIZE,
    height: SLOT_SIZE,
    borderRadius: SLOT_SIZE / 2,
    borderWidth: 1,
    borderStyle: 'dashed' as const,
    borderColor: theme.chevron,
  },
  clearLabel: { marginLeft: 'auto' as const, fontSize: 12.5, fontWeight: '600' as const, color: theme.sub },
  modeRow: { flexDirection: 'row' as const, gap: space.sm, paddingHorizontal: space.xl, paddingTop: space.lg },
  modeChip: (isActive: boolean) => ({
    paddingHorizontal: space.md + 2,
    paddingVertical: space.sm,
    borderRadius: radius.pill,
    backgroundColor: isActive ? theme.ink : theme.band,
  }),
  modeLabel: (isActive: boolean) => ({ fontSize: 12.5, fontWeight: '600' as const, color: isActive ? theme.bg : theme.sub }),
  band: { height: 10, backgroundColor: theme.band, marginTop: 22 },
  keyGrid: {
    flexDirection: 'row' as const,
    flexWrap: 'wrap' as const,
    gap: GRID_GAP,
    paddingHorizontal: space.xl,
    paddingTop: space.xl - 4,
  },
  slotSize: SLOT_SIZE,
  keySize: KEY_SIZE,
  ctaWrap: { paddingHorizontal: 20, paddingBottom: 30 },
  cta: (isEnabled: boolean) => ({
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    paddingVertical: space.lg,
    borderRadius: radius.lg,
    backgroundColor: isEnabled ? palette.brand : theme.band,
  }),
  ctaLabel: (isEnabled: boolean) => ({
    fontSize: 16,
    fontWeight: '700' as const,
    color: isEnabled ? palette.onBrand : theme.faint,
  }),
});
