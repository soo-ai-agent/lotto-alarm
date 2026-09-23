/** 디자인 토큰. 화면·스타일 파일은 색·간격·크기 리터럴을 직접 쓰지 않는다 */
export const palette = {
  brand: '#3182F6',
  onBrand: '#FFFFFF',
  /** 1·2등 강조에만 사용 */
  highlight: '#E8590C',
  /** 동행복권 공식 번호 색상 구간 */
  ball: { first: '#FBC400', second: '#69C8F2', third: '#FF7272', fourth: '#AAAAAA', fifth: '#B0D840' },
} as const;

/** 등수별 축하 연출 전용 값. 1·2등만 어두운 전면 연출을 쓴다 */
export const celebration = {
  gold: '#FFD666',
  grandScrim: 'rgba(12,13,16,.92)',
  bigScrim: 'rgba(12,13,16,.88)',
  onScrim: '#FFFFFF',
  onScrimSub: 'rgba(255,255,255,.6)',
  /** blur 필터가 없어 옅은 원을 겹쳐 번짐을 만든다 — 한 겹은 이만큼만 */
  grandGlow: 'rgba(255,214,102,.055)',
  bigGlow: 'rgba(232,89,12,.05)',
  ringColors: ['rgba(255,214,102,.7)', 'rgba(232,89,12,.6)', 'rgba(255,255,255,.35)'],
} as const;

export const lightTheme = {
  bg: '#FFFFFF',
  band: '#F2F4F6',
  fill: '#F9FAFB',
  ink: '#191F28',
  sub: '#8B95A1',
  faint: '#B0B8C1',
  chevron: '#D1D6DB',
  secondaryBg: '#F2F4F6',
  secondaryInk: '#4E5968',
  ballMissBorder: '#DCDFE4',
  ballMissInk: '#A9AFB8',
  /** 3~5등 축하 연출 배경. 화면 바탕을 덮되 어둡게 하지 않는다 */
  quietScrim: 'rgba(255,255,255,.95)',
  plainScrim: 'rgba(255,255,255,.96)',
} as const;

export type Theme = { [K in keyof typeof lightTheme]: string };

export const darkTheme: Theme = {
  bg: '#17181C',
  band: '#101114',
  fill: '#212328',
  ink: '#ECEDEF',
  sub: '#8E939C',
  faint: '#6B7078',
  chevron: '#4A4E56',
  secondaryBg: '#2A2D33',
  secondaryInk: '#C4C9D0',
  ballMissBorder: '#383C44',
  ballMissInk: '#666C76',
  quietScrim: 'rgba(23,24,28,.95)',
  plainScrim: 'rgba(23,24,28,.96)',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 12, md: 14, lg: 16, pill: 999 } as const;
export const ballSize = { row: 26, detail: 30, hero: 31, sheet: 22, key: 40 } as const;

/**
 * 앱 이름 표기에만 쓰는 서체. 아직 번들에 넣지 않아 시스템 서체로 대체된다.
 * // ponytail: 폰트 파일을 넣는 시점에 expo-font 로 올린다
 */
export const fontFamily = { display: 'DoHyeon-Regular' } as const;

export const type = {
  display: { fontFamily: fontFamily.display, fontSize: 26, letterSpacing: 0.3 },
  headline: { fontSize: 24, fontWeight: '700', lineHeight: 33, letterSpacing: -0.4 },
  section: { fontSize: 15, fontWeight: '700' },
  body: { fontSize: 14, fontWeight: '400' },
  caption: { fontSize: 12, fontWeight: '400' },
  label: { fontSize: 12, fontWeight: '700', letterSpacing: 0.5 },
  /** caption 보다 한 단계 작은 각주. 진입 화면 안내에만 쓴다 */
  micro: { fontSize: 11.5, fontWeight: '400' },
} as const;

const BALL_RANGE_SIZE = 10;

export function ballColor(value: number): string {
  const { first, second, third, fourth, fifth } = palette.ball;
  const bucket = Math.ceil(value / BALL_RANGE_SIZE);
  if (bucket <= 1) {
    return first;
  }
  if (bucket === 2) {
    return second;
  }
  if (bucket === 3) {
    return third;
  }
  if (bucket === 4) {
    return fourth;
  }
  return fifth;
}
