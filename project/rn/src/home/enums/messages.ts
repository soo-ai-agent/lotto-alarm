export enum EmptyStateMessages {
  NO_TICKET_TITLE = '등록된 티켓이\n아직 없어요',
  NO_TICKET_BODY = '용지 QR을 스캔하면 결과가 자동으로 확인됩니다',
  LOCAL_ONLY = '데이터는 이 기기에만 저장됩니다 · 계정 없음',
  ON_DEVICE_ONLY = '데이터는 이 기기에만 저장됩니다',
}

export enum HomeMessages {
  PREVIOUS_RESULT = '지난 회차 결과',
  /** 추첨일 뒤에 붙는다 — `8월 8일 토요일 추첨` */
  DRAW_DAY_SUFFIX = '토요일 추첨',
  CURRENT_ROUND = '이번 회차',
  OPEN_HISTORY = '이전 회차 보기',
  OPEN_ROUND_LOOKUP = '다른 회차 당첨번호 보기',
  MY_NUMBERS = '내 번호',
  SCAN_CTA = 'QR 스캔',
  FIRST_SCAN_CTA = '첫 티켓 스캔하기',
}
