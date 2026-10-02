export enum RegisterTicketResult {
  OK = 'OK',
  DUPLICATED = 'DUPLICATED',
  INVALID_QR = 'INVALID_QR',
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
