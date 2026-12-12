export enum RoundNavMessages {
  ROUND = '{round}회차',
  DRAW_DATE = '({drawDate})',
  PREVIOUS = '이전 회차',
  NEXT = '다음 회차',
  OPEN_SHEET = '회차 선택 열기',
}

export enum RoundSelectMessages {
  TITLE = '회차 선택',
  CLOSE = '닫기',
  FILTER_LABEL = '회차 거르기',
  CURRENT_ROUND_DATE = '{drawDate} · 이번 회차',
  WAITING = '추첨 전 · 내 용지 {count}장',
  WON = '내 용지 {count}장 · {rank}등 당첨',
  NOT_WON = '내 용지 {count}장 · 낙첨',
}

export enum RoundFilterMessages {
  ALL = '전체',
  WITH_TICKET = '내가 구매한 회차',
}
