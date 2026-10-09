export enum TicketResultMessages {
  DUPLICATED = '이미 등록된 용지예요',
  INVALID_QR = '용지의 QR을 인식하지 못했어요',
  FUTURE_ROUND = '아직 판매되지 않은 회차예요',
  INCOMPLETE_GAME = '번호 6개를 모두 선택해 주세요',
  TOO_MANY_GAMES = '한 용지에 최대 5게임까지예요',
  SAVED = '용지를 저장했어요',
  DELETED = '용지를 삭제했어요',
}

export enum CameraResultMessages {
  PERMISSION_REQUIRED = '카메라 권한이 필요해요',
  GUIDE = '용지 하단의 QR 코드를 비춰주세요',
  GUIDE_SUB = '인식되면 자동으로 등록됩니다',
  MANUAL_ENTRY = '번호 직접 입력',
  ALLOW = '허용하기',
  NOT_A_TICKET = '로또 용지의 QR이 아니에요',
  FUTURE_ROUND = '아직 판매되지 않은 회차의 코드예요',
  UNPARSED_CODE_TITLE = '읽은 값',
}

export enum CurrentTicketsMessages {
  TITLE = '이번 회차 구매 용지',
  OPEN = '구매 용지 전체 보기 ({gameCount}게임)',
  NO_TICKET = '이 회차에 등록한 용지가 없어요',
}

export enum HistoryMessages {
  TITLE = '이전 회차',
  EMPTY = '지난 회차 기록이 없어요',
  EMPTY_WITH_TICKET = '용지를 등록한 지난 회차가 없어요',
  LOAD_FAILED = '회차 기록을 불러오지 못했어요',
  ROW_META = '{drawDate} · {gameCount}게임',
  ROW_META_WITH_TICKET_COUNT = '{drawDate} · {ticketCount}장 · {gameCount}게임',
}

export enum HistoryFilterMessages {
  ALL = '전체',
  WITH_TICKET = '내가 구매한 회차 {count}',
}

export enum ScanSheetMessages {
  RESCAN = '다시 스캔',
  SAVE = '저장하기',
  OPEN_EXISTING = '기존 용지 보기',
  CLOSE = '닫기',
  CONFIRM_TITLE = '{round}회 용지를 저장할까요?',
  CONFIRM_META = '{gameCount}게임 · {price} · 추첨일 {drawDate} (토)',
  DUPLICATED_META = '{round}회 · {registeredDate}에 등록했습니다',
}

export enum ManualEntryMessages {
  TITLE = '번호 직접 입력',
  HEADLINE = '번호를 입력해 주세요',
  ROUND_PICKER_TITLE = '회차 선택',
  DELETE_GAME = '게임 삭제',
  SUBLINE = '{drawDate} (토) 추첨 · 게임당 번호 {numberCount}개',
  SAVE = '{gameCount}게임 저장하기',
  NEED_MORE_NUMBERS = '번호 {remaining}개 더 선택해 주세요',
  CLEAR = '지우기',
}

export enum TicketSourceMessages {
  QR = '용지 QR 스캔',
  MANUAL = '번호 직접 입력',
}

export enum TicketDetailMessages {
  DELETE = '이 용지 삭제',
  DELETE_TITLE = '이 용지를 삭제할까요?',
  DELETE_BODY = '삭제하면 되돌릴 수 없어요',
  DELETE_CONFIRM = '삭제',
  DELETE_CANCEL = '취소',
  NO_MATCH_HEADLINE = '이번엔 스치지 않았어요',
  WAITING_HEADLINE = '추첨을 기다리고 있어요',
  ROUND_LINE = '{round}회 · {drawDate} 추첨',
  WON_PRIZE = '{prize} 당첨됐어요',
  WON_RANK = '{rank}등 당첨됐어요',
}

export enum TicketCardMessages {
  ORDER = '용지 {order}',
  META = '{source} · {registeredDate} 등록',
  GAME_COUNT = '{count}게임',
  MATCH_COUNT = '{count}개 일치',
  MATCH_WITH_BONUS = '{count}개 + 보너스 일치',
  PRIZE = '{rank}등 · {prize}',
}
