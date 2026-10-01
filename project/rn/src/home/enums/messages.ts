export enum EmptyStateMessages {
  NO_TICKET_TITLE = '등록된 용지가\n아직 없어요',
  NO_TICKET_BODY = '용지 QR을 스캔하면 결과가 자동으로 확인됩니다',
  LOCAL_ONLY = '데이터는 이 기기에만 저장됩니다',
  ON_DEVICE_ONLY = '데이터는 이 기기에만 저장됩니다',
}

export enum HomeMessages {
  CURRENT_ROUND = '이번 회차',
  OPEN_HISTORY = '이전 회차 보기',
  OPEN_SETTINGS = '설정',
  PURCHASED_TICKETS = '구매 용지',
  SCAN_CTA = 'QR 스캔',
  FIRST_SCAN_CTA = '첫 용지 스캔하기',
}

/** 홈 맨 위 큰 문장. `{…}` 는 fillMessage 가 채운다 */
/** 구매 용지 묶음에 붙는 꼬리말 */
export enum PurchasedTicketsMessages {
  TICKET_COUNT = '{count}장',
  MORE_GAMES = '{openLabel} ({total}게임)',
}

export enum HeadlineMessages {
  NO_TICKET_IN_ROUND = '{round}회 용지가\n아직 없어요',
  CHECKING = '{round}회 결과를\n확인하고 있어요',
  CHECKED = '{round}회 결과가\n확인됐어요',
  WON_AMOUNT = '{round}회,\n{amount} 당첨됐어요',
  WON_RANK = '{round}회,\n{rank}등 당첨됐어요',
  COUNTDOWN_MINUTES = '{round}회 추첨까지\n{minutes}분 {seconds}초 남았어요',
  COUNTDOWN_HOURS = '{round}회 추첨까지\n{hours}시간 {minutes}분 {seconds}초 남았어요',
  COUNTDOWN_DAYS = '{round}회 추첨까지\n{days}일 {hours}시간 {minutes}분 {seconds}초 남았어요',
}
