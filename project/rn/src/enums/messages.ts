/**
 * 사용자에게 보이는 문장은 전부 여기에 모은다.
 * 낙첨을 실패로 연출하지 않는다 — 경고·위로 문구를 넣지 않는다.
 */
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
  DONE = '결과 확인됨',
  NOT_REGISTERED = '미등록',
  NO_MATCH = '낙첨',
}

export enum CameraResultMessages {
  PERMISSION_REQUIRED = '카메라 권한이 필요해요',
  GUIDE = '용지 하단의 QR 코드를 비춰주세요',
  GUIDE_SUB = '인식되면 자동으로 등록됩니다',
}

export enum EmptyStateMessages {
  NO_TICKET_TITLE = '아직 등록한 티켓이 없어요',
  NO_TICKET_BODY = '용지 QR을 스캔하면 결과가 자동으로 확인됩니다',
  LOCAL_ONLY = '데이터는 이 기기에만 저장됩니다 · 계정 없음',
}
