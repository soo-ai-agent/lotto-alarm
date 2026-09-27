export enum RegisterTicketResult {
  OK = 'OK',
  DUPLICATED = 'DUPLICATED',
  INVALID_QR = 'INVALID_QR',
  /** 아직 판매된 적 없는 회차 — 실물 용지가 존재할 수 없다 */
  FUTURE_ROUND = 'FUTURE_ROUND',
  INCOMPLETE_GAME = 'INCOMPLETE_GAME',
  TOO_MANY_GAMES = 'TOO_MANY_GAMES',
}

export enum CheckRoundResult {
  OK = 'OK',
  NOT_DRAWN_YET = 'NOT_DRAWN_YET',
}

export enum CheckPendingResult {
  OK = 'OK',
  NOTHING_TO_CHECK = 'NOTHING_TO_CHECK',
  ALL_FAILED = 'ALL_FAILED',
}

export enum ListStatus {
  OK = 'OK',
  EMPTY = 'EMPTY',
  ERROR = 'ERROR',
}

export enum ErrorLevel {
  INLINE = 'INLINE',
  NOTIFY = 'NOTIFY',
}
