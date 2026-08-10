/** 티켓 등록 결과. 예상된 비정상 분기는 여기로 돌려준다 */
export enum RegisterTicketResult {
  OK = 'OK',
  DUPLICATED = 'DUPLICATED',
  INVALID_QR = 'INVALID_QR',
  INCOMPLETE_GAME = 'INCOMPLETE_GAME',
  TOO_MANY_GAMES = 'TOO_MANY_GAMES',
}

/** 회차 조회 결과 */
export enum CheckRoundResult {
  OK = 'OK',
  NOT_DRAWN_YET = 'NOT_DRAWN_YET',
}

/** 미판정 회차 일괄 조회 결과. ALL_FAILED 일 때만 연결 불가 화면을 띄운다 */
export enum CheckPendingResult {
  OK = 'OK',
  NOTHING_TO_CHECK = 'NOTHING_TO_CHECK',
  ALL_FAILED = 'ALL_FAILED',
}
