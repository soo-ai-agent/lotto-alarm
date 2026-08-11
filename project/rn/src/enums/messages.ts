/**
 * 사용자에게 보이는 문장은 전부 여기에 모은다.
 * 낙첨을 실패로 연출하지 않는다 — 경고·위로 문구를 넣지 않는다.
 */
/** 앱 자체를 가리키는 표기. 스토어 이름(`app.json` 의 name)과 같아야 한다 */
export enum AppMessages {
  NAME = '행운의 로또',
}

/** 어느 화면에서나 같은 뜻으로 쓰는 문구 */
export enum CommonMessages {
  CANCEL = '취소',
}

export enum TicketResultMessages {
  DUPLICATED = '이미 등록된 티켓이에요',
  INVALID_QR = '용지의 QR을 인식하지 못했어요',
  INCOMPLETE_GAME = '번호 6개를 모두 선택해 주세요',
  TOO_MANY_GAMES = '한 티켓에 최대 5게임까지예요',
  SAVED = '티켓을 저장했어요',
  DELETED = '티켓을 삭제했어요',
}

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

export enum CameraResultMessages {
  PERMISSION_REQUIRED = '카메라 권한이 필요해요',
  GUIDE = '용지 하단의 QR 코드를 비춰주세요',
  GUIDE_SUB = '인식되면 자동으로 등록됩니다',
  MANUAL_ENTRY = '번호 직접 입력',
  ALLOW = '허용하기',
  NOT_A_TICKET = '로또 용지의 QR이 아니에요',
}

export enum EmptyStateMessages {
  NO_TICKET_TITLE = '등록된 티켓이\n아직 없어요',
  NO_TICKET_BODY = '용지 QR을 스캔하면 결과가 자동으로 확인됩니다',
  LOCAL_ONLY = '데이터는 이 기기에만 저장됩니다 · 계정 없음',
  ON_DEVICE_ONLY = '데이터는 이 기기에만 저장됩니다',
}

export enum HomeMessages {
  PREVIOUS_RESULT = '지난 회차 결과',
  CURRENT_ROUND = '이번 회차',
  OPEN_HISTORY = '이전 회차 보기',
  MY_NUMBERS = '내 번호',
  SCAN_CTA = 'QR 스캔',
  FIRST_SCAN_CTA = '첫 티켓 스캔하기',
}

/** 이전 회차 목록 화면 */
export enum HistoryMessages {
  TITLE = '이전 회차',
  EMPTY = '지난 회차 기록이 없어요',
}

/** 추첨까지 남은 날. 하루·이틀·사흘은 세는 말을 그대로 쓴다 */
export enum DrawCountdownMessages {
  ONE_DAY = '하루 남았어요',
  TWO_DAYS = '이틀 남았어요',
  THREE_DAYS = '사흘 남았어요',
}

/** 스캔 확인·중복 시트 */
export enum ScanSheetMessages {
  RESCAN = '다시 스캔',
  SAVE = '저장하기',
  OPEN_EXISTING = '기존 티켓 보기',
  CLOSE = '닫기',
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

export enum ManualEntryMessages {
  TITLE = '번호 직접 입력',
  HEADLINE_SUFFIX = '회\n번호를 입력해 주세요',
  CLEAR = '지우기',
}

/** 티켓을 등록한 경로. TicketSource 값으로 찾는다 */
export enum TicketSourceMessages {
  QR = '용지 QR 스캔',
  MANUAL = '번호 직접 입력',
}

export enum TicketDetailMessages {
  DRAW_NUMBERS = '당첨번호',
  DELETE = '이 티켓 삭제',
  DELETE_TITLE = '이 티켓을 삭제할까요?',
  DELETE_BODY = '삭제하면 되돌릴 수 없어요',
  DELETE_CONFIRM = '삭제',
  DELETE_CANCEL = '취소',
  NO_MATCH_HEADLINE = '이번엔 스치지 않았어요',
  WAITING_HEADLINE = '추첨을 기다리고 있어요',
}
