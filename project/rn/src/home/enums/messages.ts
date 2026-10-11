export enum EmptyStateMessages {
  NO_TICKET_TITLE = '등록된 용지가 아직 없어요',
  NO_TICKET_BODY = '용지 QR을 스캔하면 결과가 자동으로 확인됩니다',
  LOCAL_ONLY = '데이터는 이 기기에만 저장됩니다',
}

export enum HomeMessages {
  ROUND_SELECT = '{round}회',
  ROUND_SELECT_CURRENT = '{round}회 · 이번 회차',
  ROUND_SELECT_HINT = '회차 바꾸기',
  OPEN_SETTINGS = '설정',
  ADD_TICKET_CTA = '용지 추가하기',
  FIRST_TICKET_CTA = '첫 용지 등록하기',
  REGISTER_CTA = '구매한 용지 등록하기',
  PRIZE_PENDING_LINE = '당첨금 집계 중',
}

export enum HomeHeadlineMessages {
  NO_TICKET_IN_ROUND = '이 회차 용지가 아직 없어요',
  CHECKING = '결과를 확인하고 있어요',
  DRAWING = '추첨 중이에요',
  NOT_WON = '결과가 확인됐어요',
  WON_PRIZE = '{prize} 당첨됐어요',
  WON_RANK = '{rank}등 당첨됐어요',
  SALES_CLOSED = '판매가 마감됐어요',
  SALES_CLOSE_LABEL = '판매 마감일자',
  SALES_CLOSE_DATE = '{year}년 {drawDate} 토요일 오후 8시',
  DRAW_LABEL = '추첨일자',
  DRAW_DATE = '{year}년 {drawDateTime}',
  REMAINING_MINUTES = '{minutes}분 {seconds}초 남음',
  REMAINING_HOURS = '{hours}시간 {minutes}분 남음',
  REMAINING_DAYS = '{days}일 {hours}시간 {minutes}분 남음',
}
