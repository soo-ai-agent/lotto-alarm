export enum TicketResultMessages {
  DUPLICATED = '이미 등록된 용지예요',
  INVALID_QR = '용지의 QR을 인식하지 못했어요',
  FUTURE_ROUND = '아직 판매되지 않은 회차예요',
  INCOMPLETE_GAME = '번호 6개를 모두 선택해 주세요',
  TOO_MANY_GAMES = '한 용지에 최대 5게임까지예요',
  SAVED = '용지를 저장했어요',
  DELETED = '용지를 삭제했어요',
}

export enum TicketSourceMessages {
  QR = '용지 QR 스캔',
  MANUAL = '번호 직접 입력',
}

export enum SelectedTicketMessages {
  DELETE = '이 용지 삭제',
  /** 용지 카드 머리줄의 좁은 자리 */
  DELETE_SHORT = '삭제',
  DELETE_TITLE = '이 용지를 삭제할까요?',
  DELETE_BODY = '삭제하면 되돌릴 수 없어요',
  DELETE_CONFIRM = '삭제',
  DELETE_CANCEL = '취소',
  CLAIM_DEADLINE = '당첨금 지급기한은 지급개시일(추첨 다음 영업일)부터 1년이에요',
}

export enum TicketCardMessages {
  META = '{source} · {registeredDate} 등록',
  GAME_COUNT = '{count}게임',
  TICKET_TAB = '용지 {order}',
}
