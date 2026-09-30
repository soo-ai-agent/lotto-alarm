import { TextSize } from '../enums/appearance';

export const palette = {
  brand: '#3182F6',
  onBrand: '#FFFFFF',
  highlight: '#E8590C',
  ball: { first: '#FBC400', second: '#69C8F2', third: '#FF7272', fourth: '#AAAAAA', fifth: '#B0D840' },
} as const;

export const celebration = {
  gold: '#FFD666',
  grandScrim: 'rgba(12,13,16,.92)',
  bigScrim: 'rgba(12,13,16,.88)',
  onScrim: '#FFFFFF',
  onScrimSub: 'rgba(255,255,255,.6)',
  grandGlow: 'rgba(255,214,102,.055)',
  bigGlow: 'rgba(232,89,12,.05)',
  ringColors: ['rgba(255,214,102,.7)', 'rgba(232,89,12,.6)', 'rgba(255,255,255,.35)'],
} as const;

export const lightTheme = {
  bg: '#FFFFFF',
  band: '#F2F4F6',
  fill: '#F9FAFB',
  ink: '#191F28',
  sub: '#5F6B7A',
  faint: '#6B7684',
  chevron: '#9AA3AD',
  secondaryBg: '#F2F4F6',
  secondaryInk: '#4E5968',
  ballMissBorder: '#DCDFE4',
  ballMissInk: '#A9AFB8',
  quietScrim: 'rgba(255,255,255,.95)',
  plainScrim: 'rgba(255,255,255,.96)',
} as const;

export type Theme = { [K in keyof typeof lightTheme]: string };

export const darkTheme: Theme = {
  bg: '#17181C',
  band: '#101114',
  fill: '#212328',
  ink: '#ECEDEF',
  sub: '#A8AEB7',
  faint: '#949AA3',
  chevron: '#6B7078',
  secondaryBg: '#2A2D33',
  secondaryInk: '#C4C9D0',
  ballMissBorder: '#383C44',
  ballMissInk: '#666C76',
  quietScrim: 'rgba(23,24,28,.95)',
  plainScrim: 'rgba(23,24,28,.96)',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 12, md: 14, lg: 16, pill: 999 } as const;
export const ballSize = { row: 44, detail: 40, hero: 42, sheet: 38, key: 40 } as const;

/** 로고 마크 그림(assets/logo-mark*.png)의 가로세로 — 크기를 바꿔도 이 비율을 지킨다 */
export const logoMarkRatio = { width: 40, height: 36 } as const;

/**
 * 앱 이름 표기에만 쓰는 서체. 아직 번들에 넣지 않아 시스템 서체로 대체된다.
 * // ponytail: 폰트 파일을 넣는 시점에 expo-font 로 올린다
 */
export const fontFamily = { display: 'DoHyeon-Regular' } as const;

export const type = {
  display: { fontFamily: fontFamily.display, fontSize: 31.5, letterSpacing: 0.3 },
  headline: { fontSize: 29, fontWeight: '700', lineHeight: 40, letterSpacing: -0.4 },
  section: { fontSize: 18, fontWeight: '700' },
  body: { fontSize: 17, fontWeight: '400' },
  caption: { fontSize: 14.5, fontWeight: '400' },
  label: { fontSize: 17, fontWeight: '700', letterSpacing: 0.5 },
  micro: { fontSize: 14, fontWeight: '400' },
} as const;

/**
 * 설정의 글자 크기별 배율. 스타일의 fontSize·lineHeight 에만 곱한다 (useStyles).
 * 한 단계마다 디자인 원본의 15% 씩 줄여, 버튼을 바꾸면 차이가 눈에 띄게 한다.
 */
export const textScale: Record<TextSize, number> = {
  [TextSize.SMALL]: 0.6,
  [TextSize.NORMAL]: 0.75,
  [TextSize.LARGE]: 0.9,
};

/** 설정에서 글자 크기를 한 번도 고르지 않았을 때 */
export const DEFAULT_TEXT_SIZE = TextSize.LARGE;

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
