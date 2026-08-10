/** 게임 선택 방식 */
export enum PickMode {
  AUTO = '자동',
  MANUAL = '수동',
  SEMI_AUTO = '반자동',
}

/** 티켓 안의 게임 라벨 */
export enum GameLabel {
  A = 'A',
  B = 'B',
  C = 'C',
  D = 'D',
  E = 'E',
}

/** 등수. NONE 은 낙첨 */
export enum Rank {
  NONE = 0,
  FIRST = 1,
  SECOND = 2,
  THIRD = 3,
  FOURTH = 4,
  FIFTH = 5,
}

/** 티켓 등록 경로 */
export enum TicketSource {
  QR = 'QR',
  MANUAL = 'MANUAL',
}

/**
 * 축하 연출 강도. 1·2등만 전면 강조를 허용하고 아래로 갈수록 담담해진다.
 * 낙첨에는 연출이 없다 (기획 제약).
 */
export enum CelebrationLevel {
  GRAND = 'GRAND',
  BIG = 'BIG',
  QUIET = 'QUIET',
  PLAIN = 'PLAIN',
}

/** 회차 카드에 표시할 판정 진행 상태 */
export enum RoundCheckStatus {
  WAITING_DRAW = 'WAITING_DRAW',
  CHECKING = 'CHECKING',
  DONE = 'DONE',
  FAILED = 'FAILED',
}
