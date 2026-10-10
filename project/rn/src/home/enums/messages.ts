export enum EmptyStateMessages {
  NO_TICKET_TITLE = '등록된 용지가\n아직 없어요',
  NO_TICKET_BODY = '용지 QR을 스캔하면 결과가 자동으로 확인됩니다',
  LOCAL_ONLY = '데이터는 이 기기에만 저장됩니다',
}

export enum HomeMessages {
  CURRENT_ROUND = '이번 회차',
  OPEN_HISTORY = '이전 회차 보기',
  OPEN_SETTINGS = '설정',
  PURCHASED_TICKETS = '구매 용지',
  SCAN_CTA = 'QR 스캔',
  FIRST_SCAN_CTA = '첫 용지 스캔하기',
  REGISTER_CTA = '구매한 용지 등록하기',
  SALES_CLOSE_LINE = '{drawDate} 토요일 오후 8시 마감',
  DRAW_AT_LINE = '{drawDateTime} 추첨',
  TICKET_GROUP = '용지 {order} · {registeredDate} 등록',
  SUMMARY_COUNT = '{ticketCount}장 · {gameCount}게임',
  SUMMARY_WAITING = '추첨 뒤 맞힌 번호가 표시돼요',
  SUMMARY_CHECKING = '결과를 확인하고 있어요',
  SUMMARY_NO_WIN = '당첨된 게임 없음',
  SUMMARY_WON = '{winCount}게임 당첨',
  SUMMARY_WON_DETAIL = '{gameCount}게임 중 · 최고 {rank}등',
}

export enum HomeHeadlineMessages {
  NO_TICKET_IN_ROUND = '{round}회 용지가\n아직 없어요',
  CHECKING = '{round}회 결과를\n확인하고 있어요',
  NOT_WON = '{round}회 결과가\n확인됐어요',
  WON_PRIZE = '{round}회,\n{prize} 당첨됐어요',
  WON_RANK = '{round}회,\n{rank}등 당첨됐어요',
  SALES_CLOSED = '{round}회 판매가\n마감됐어요',
  SALES_CLOSE_LEAD = '{round}회 판매 마감까지',
  DRAW_LEAD = '{round}회 추첨까지',
  REMAINING_MINUTES = '{minutes}분 {seconds}초',
  REMAINING_HOURS = '{hours}시간 {minutes}분',
  REMAINING_DAYS = '{days}일 {hours}시간 {minutes}분',
}
