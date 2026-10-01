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
  /** 인식은 됐지만 파싱에 실패한 문자열을 그대로 보여준다 (개발 빌드 전용) */
  RAW_CODE_TITLE = '읽은 값',
}

/** 지난 회차를 열었을 때의 제목 */
export enum CurrentTicketsTitleMessages {
  PAST_ROUND = '{round}회',
}

export enum CurrentTicketsMessages {
  TITLE = '이번 회차 구매 용지',
  /** 홈에서 접힌 게임을 펼치는 버튼. 뒤에 게임 수가 붙는다 */
  OPEN = '구매 용지 전체 보기',
  NO_TICKET = '이 회차에 등록한 용지가 없어요',
}

export enum HistoryMessages {
  TITLE = '이전 회차',
  EMPTY = '지난 회차 기록이 없어요',
  /** 용지를 등록한 회차만 골랐는데 하나도 없을 때 */
  EMPTY_WITH_TICKET = '용지를 등록한 지난 회차가 없어요',
  LOAD_FAILED = '회차 기록을 불러오지 못했어요',
}

/** 회차 목록 한 줄. `{…}` 는 fillMessage 가 채운다 */
/** 한 회차에 용지가 여러 장일 때의 묶음 제목 */
export enum TicketBlockMessages {
  TICKET_INDEX = '용지 {index}',
}

export enum HistoryRowMessages {
  META = '{drawDate}{ticketCount} · {gameCount}게임',
  TICKET_COUNT = ' · {count}장',
  RANK_WON = '{rank}등 당첨',
}

export enum HistoryFilterMessages {
  ALL = '전체',
  WITH_TICKET = '내 용지',
}

/** 스캔 확인 시트 문장 */
export enum ScanConfirmMessages {
  TITLE = '{round}회 용지를 저장할까요?',
  META = '{gameCount}게임 · {price} · 추첨일 {drawDate} (토)',
  DUPLICATED_META = '{round}회 · {registeredDate}에 등록했습니다',
}

export enum ScanSheetMessages {
  RESCAN = '다시 스캔',
  SAVE = '저장하기',
  OPEN_EXISTING = '기존 용지 보기',
  CLOSE = '닫기',
}

/** 수동 입력 화면의 값이 섞인 문장 */
export enum ManualEntryLineMessages {
  SUBLINE = '{drawDate} (토) 추첨 · 게임당 번호 {numbersPerGame}개',
  SAVE = '{gameCount}게임 저장하기',
  NEED_MORE = '번호 {remaining}개 더 선택해 주세요',
}

export enum ManualEntryMessages {
  TITLE = '번호 직접 입력',
  HEADLINE_SUFFIX = '회\n번호를 입력해 주세요',
  CLEAR = '지우기',
}

export enum TicketSourceMessages {
  QR = '용지 QR 스캔',
  MANUAL = '번호 직접 입력',
}

/** 용지 상세 문장 */
export enum TicketDetailLineMessages {
  MY_GAMES_COUNT = '{label} {count}개',
  ROUND_LINE = '{round}회 · {drawDate} 추첨',
  REGISTERED_LINE = '{registeredDate} 등록 · {source}',
  WON_AMOUNT = '{amount} 당첨됐어요',
  WON_RANK = '{rank}등 당첨됐어요',
}

export enum TicketDetailMessages {
  DRAW_NUMBERS = '당첨번호',
  /** 뒤에 게임 수가 붙는다 */
  MY_GAMES = '내 게임',
  DELETE = '이 용지 삭제',
  DELETE_TITLE = '이 용지를 삭제할까요?',
  DELETE_BODY = '삭제하면 되돌릴 수 없어요',
  DELETE_CONFIRM = '삭제',
  DELETE_CANCEL = '취소',
  NO_MATCH_HEADLINE = '이번엔 스치지 않았어요',
  WAITING_HEADLINE = '추첨을 기다리고 있어요',
}
