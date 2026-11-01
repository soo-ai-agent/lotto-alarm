export const palette = {
  brand: '#3182F6',
  onBrand: '#FFFFFF',
  /** 밝은 로또 공 위에서도 숫자 대비를 유지한다 */
  onBall: '#191F28',
  highlight: '#E8590C',
  /** 삭제 버튼 전용 — 낙첨·조회 실패에는 쓰지 않는다 */
  danger: '#F04452',
  /** 마감·추첨까지 1시간 아래로 남은 시간 — 삭제의 빨강과 뜻이 달라 따로 둔다 */
  urgent: '#E8433A',
  /** 삭제 버튼 바탕 — danger 를 옅게. 라이트·다크 모두 같은 값으로 읽힌다 */
  dangerSoft: 'rgba(240,68,82,.12)',
  ball: { first: '#FBC400', second: '#69C8F2', third: '#FF7272', fourth: '#AAAAAA', fifth: '#B0D840' },
} as const;

export const celebration = {
  gold: '#FFD666',
  grandScrim: 'rgba(12,13,16,.92)',
  bigScrim: 'rgba(12,13,16,.88)',
  onScrim: '#FFFFFF',
  onScrimSub: 'rgba(255,255,255,.6)',
  grandGlow: 'rgba(255,214,102,.0275)',
  bigGlow: 'rgba(232,89,12,.025)',
  ringColors: ['rgba(255,214,102,.7)', 'rgba(232,89,12,.6)', 'rgba(255,255,255,.35)'],
} as const;

/** 카메라 화면은 다크 모드 설정과 상관없이 늘 어둡다 */
export const camera = {
  bg: '#131519',
  ink: '#FFFFFF',
  sub: 'rgba(255,255,255,.55)',
} as const;

export const lightTheme = {
  bg: '#FFFFFF',
  band: '#F2F4F6',
  fill: '#F2F4F6',
  ink: '#191F28',
  sub: '#5F6B7A',
  chevron: '#9AA3AD',
  paper: '#FFFFFF',
  paperBorder: '#F2F4F6',
  secondaryBg: '#F2F4F6',
  secondaryInk: '#4E5968',
  ballMissBorder: '#DCDFE4',
  ballMissInk: '#66717D',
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
  chevron: '#6B7078',
  // 다크 바탕(bg)과 같은 색이면 용지가 묻혀서 한 단계 밝게 띄운다
  paper: '#212328',
  paperBorder: '#383C44',
  secondaryBg: '#2A2D33',
  secondaryInk: '#C4C9D0',
  ballMissBorder: '#383C44',
  ballMissInk: '#80868F',
  quietScrim: 'rgba(23,24,28,.95)',
  plainScrim: 'rgba(23,24,28,.96)',
};

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 12, md: 14, lg: 16, pill: 999 } as const;
export const ballSize = { row: 40, hero: 42, sheet: 38, compact: 26 } as const;

export const logoMarkRatio = { width: 40, height: 36 } as const;

/** App.tsx 의 useFonts 가 이 이름으로 서체를 올린다 */
export const fontFamily = { display: 'Dongle-Bold' } as const;

/** RN 이 자동으로 잡던 줄 높이(iOS 약 1.19배)와 거의 같게 둔다 — 글자마다 줄 높이를 정해 두어 배율을 함께 곱한다 */
const LINE_HEIGHT_RATIO: number = 1.2;

interface FontSizeWithLineHeight {
  fontSize: number;
  lineHeight: number;
}

export function fontSizeWithLineHeight(fontSize: number): FontSizeWithLineHeight {
  return { fontSize, lineHeight: Math.round(fontSize * LINE_HEIGHT_RATIO) };
}

/** 글자 크기는 이 여섯 단계만 쓴다 — 앱 이름(Dongle) 크기는 로고라서 여기 들지 않는다 */
export const fontStep = { xs: 13, sm: 15, md: 17, lg: 20, xl: 24, xxl: 30 } as const;

export const typeScale = {
  display: { fontFamily: fontFamily.display, ...fontSizeWithLineHeight(54) },
  headline: { fontSize: fontStep.xxl, fontWeight: '700', lineHeight: 40, letterSpacing: -0.4 },
  section: { ...fontSizeWithLineHeight(fontStep.md), fontWeight: '700' },
  body: { fontSize: fontStep.md, lineHeight: 26, fontWeight: '400' },
  caption: { fontSize: fontStep.sm, lineHeight: 22, fontWeight: '400' },
  micro: { fontSize: fontStep.xs, lineHeight: 18, fontWeight: '400' },
} as const;

export const interaction = { minTarget: 44, pressedOpacity: 0.65 } as const;
