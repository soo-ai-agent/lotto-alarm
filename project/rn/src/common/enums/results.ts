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

/** 목록 3상태 표현형 (`src/common/lib/listState.ts` 의 ListState 가 쓴다) */
export enum ListStatus {
  OK = 'OK',
  EMPTY = 'EMPTY',
  ERROR = 'ERROR',
}

/** 실패를 사용자에게 보이는 방식. 조회 실패는 INLINE 이다 — 팝업 금지 */
export enum ErrorLevel {
  /** 화면 안에 인라인으로 표시 */
  INLINE = 'INLINE',
  /** 알림 창구로 표시 */
  NOTIFY = 'NOTIFY',
}
