export enum HomeMessages {
  LOGO = '행운의 로또 알리미',
  OPEN_SETTINGS = '설정',
  MY_TICKETS = '내 용지',
  MY_TICKETS_COUNT = '내 용지 {count}장',
  WON_TICKETS = '당첨 {count}장',
  REGISTER_CTA = '용지 등록',
  ADD_TICKET_CTA = '용지 추가',
}

export enum EmptyTicketsMessages {
  TITLE = '이 회차에 등록한 용지가 없어요',
  /** 이번 회차에서만 덧붙인다 — 지난 회차는 지금 찍어도 결과가 바로 나온다 */
  CURRENT_ROUND_BODY = 'QR을 찍어 두면 추첨 뒤 결과를 여기서 봐요',
}
