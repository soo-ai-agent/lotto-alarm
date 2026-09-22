export enum DrawResultMessages {
  FETCH_FAILED = '결과를 확인하지 못했어요',
  RETRY = '다시 시도',
  WAITING_DRAW = '추첨 대기',
  CHECKING = '확인 중',
  /** 게임 행에서는 판정 중을 점 세 개로만 알린다 */
  CHECKING_ROW = '···',
  DONE = '결과 확인됨',
  NOT_REGISTERED = '미등록',
  NO_MATCH = '낙첨',
}

/** 추첨까지 남은 날. 하루·이틀·사흘은 세는 말을 그대로 쓴다 */
export enum DrawCountdownMessages {
  ONE_DAY = '하루 남았어요',
  TWO_DAYS = '이틀 남았어요',
  THREE_DAYS = '사흘 남았어요',
}

/** 조회 자체가 불가능할 때의 전체 화면 */
export enum ConnectionMessages {
  TITLE = '결과를 불러오지 못했어요',
  BODY = '추첨 결과 서버에 연결하지 못했습니다.\n네트워크를 확인한 뒤 다시 시도해 주세요.',
  RETRY = '다시 시도',
  SHOW_MY_NUMBERS = '내 번호만 보기',
  TICKETS_KEPT = '등록한 티켓은 기기에 그대로 있습니다',
}

/**
 * 등수별 축하 연출 문구.
 * 1~3등 당첨금은 회차마다 달라 앱이 알 수 없으므로 금액 대신 등수를 크게 보여준다.
 */
export enum CelebrationMessages {
  WON = '당첨됐어요',
  CHECK_AT_STORE = '당첨금은 판매점·은행에서 확인하세요',
  RECORDED = '기록에 남겼어요',
  DISMISS = '화면을 눌러 닫기',
}
